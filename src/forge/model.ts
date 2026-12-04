// The direct model path for runs that do not go through Rovo chat (the panel's Run button, the label trigger and the
// evaluation): a Gemini model on Google Cloud's Vertex AI, called over Forge's declared egress. The app makes no Forge
// LLM calls. Receipts and public copy say "the model".
//
// Configuration (Forge environment variables, set with `forge variables set`; the key with --encrypt):
//   VERTEX_API_KEY  a Vertex AI API key, restricted to the Vertex AI API (required)
//   VERDICT_MODEL   the model id (default gemini-3.1-pro-preview)

import { fetch } from '@forge/api';
import type { Decider } from '../core/engine';
import type { Proposal } from '../core/types';
import { parseProposal, promptFor, VERDICT_RULES } from '../core/prompt';
import { vertexRequest, vertexUrl, proposalOf, type VertexResponse } from '../core/vertex';

const model = (): string => process.env.VERDICT_MODEL ?? 'gemini-3.1-pro-preview';

export const modelDecider: Decider = async (ctx, floor, feedback) => {
  const key = process.env.VERTEX_API_KEY;
  if (!key) throw new Error('The model is not configured for this app (VERTEX_API_KEY is not set).');
  const prompt = `${promptFor(ctx, floor, feedback)}\n\nSubmit your answer with the submit_verdict tool.`;
  const res = await fetch(vertexUrl(model(), key), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(vertexRequest(VERDICT_RULES, prompt)),
  });
  if (!res.ok) throw new Error(`The model call failed with HTTP ${String(res.status)}: ${(await res.text()).slice(0, 300)}`);
  const body = (await res.json()) as VertexResponse;
  const { proposal, text } = proposalOf(body);
  return proposal ?? (parseProposal(text) as Proposal);
};

/** The model id in use, for evaluation records only (public copy says "the model"). */
export const modelInUse = (): Promise<string> => Promise.resolve(model());
