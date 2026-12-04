// The Vertex AI request and response shapes for one verdict, kept free of Forge so they can be tested offline.
// The answer comes back as a forced function call, so it arrives as structured arguments rather than JSON written into
// prose (a free-text answer with an unescaped quote failed to parse on the live site).

import type { Proposal } from './types';

export const VERTEX_HOST = 'aiplatform.googleapis.com';

export function vertexUrl(model: string, key: string): string {
  return `https://${VERTEX_HOST}/v1/publishers/google/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
}

const SUBMIT = {
  name: 'submit_verdict',
  description: 'Submit the one verdict for the issue, with cited evidence.',
  parameters: {
    type: 'OBJECT',
    required: ['verdict', 'why', 'evidence', 'wouldChange'],
    properties: {
      verdict: { type: 'STRING', enum: ['DUPLICATE', 'READY', 'BLOCKED', 'RISKY'] },
      why: { type: 'STRING', description: 'One or two plain sentences.' },
      evidence: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          required: ['claim', 'cite', 'asserts'],
          properties: {
            claim: { type: 'STRING' },
            cite: {
              type: 'OBJECT',
              required: ['kind', 'id'],
              properties: { kind: { type: 'STRING', enum: ['issue', 'page', 'pr'] }, id: { type: 'STRING' } },
            },
            asserts: { type: 'STRING', enum: ['open', 'done', 'blocker', 'duplicate', 'reverted', 'decision', 'mentioned'] },
          },
        },
      },
      wouldChange: { type: 'ARRAY', items: { type: 'STRING' }, maxItems: '3' },
    },
  },
};

export function vertexRequest(system: string, prompt: string): Record<string, unknown> {
  return {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    tools: [{ functionDeclarations: [SUBMIT] }],
    toolConfig: { functionCallingConfig: { mode: 'ANY', allowedFunctionNames: ['submit_verdict'] } },
    generationConfig: { temperature: 0, maxOutputTokens: 8192 },
  };
}

export interface VertexResponse {
  candidates?: { content?: { parts?: { text?: string; functionCall?: { name?: string; args?: unknown } }[] } }[];
}

/** The submitted proposal when the model called the tool, else the text it wrote (parsed by the caller). */
export function proposalOf(body: VertexResponse): { proposal: Proposal | null; text: string } {
  const parts = body.candidates?.[0]?.content?.parts ?? [];
  const call = parts.find((p) => p.functionCall?.name === 'submit_verdict')?.functionCall;
  if (call?.args) {
    const args = call.args;
    return { proposal: (typeof args === 'string' ? JSON.parse(args) : args) as Proposal, text: '' };
  }
  return { proposal: null, text: parts.map((p) => p.text ?? '').join('') };
}
