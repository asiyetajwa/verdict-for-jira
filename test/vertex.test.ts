import { test } from 'node:test';
import assert from 'node:assert/strict';
import { proposalOf, vertexRequest, vertexUrl } from '../src/core/vertex';

test('the request forces the submit_verdict function', () => {
  const r = vertexRequest('rules', 'prompt') as { toolConfig: { functionCallingConfig: { mode: string; allowedFunctionNames: string[] } } };
  assert.equal(r.toolConfig.functionCallingConfig.mode, 'ANY');
  assert.deepEqual(r.toolConfig.functionCallingConfig.allowedFunctionNames, ['submit_verdict']);
});

test('the url names the model and carries the key, encoded', () => {
  assert.equal(vertexUrl('gemini-x', 'a/b'), 'https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-x:generateContent?key=a%2Fb');
});

test('a function call comes back as the proposal', () => {
  const args = { verdict: 'READY', why: 'w', evidence: [], wouldChange: [] };
  const { proposal } = proposalOf({ candidates: [{ content: { parts: [{ functionCall: { name: 'submit_verdict', args } }] } }] });
  assert.deepEqual(proposal, args);
});

test('text without a call is handed back for parsing', () => {
  const out = proposalOf({ candidates: [{ content: { parts: [{ text: '{"verdict":"RISKY"}' }] } }] });
  assert.equal(out.proposal, null);
  assert.equal(out.text, '{"verdict":"RISKY"}');
});
