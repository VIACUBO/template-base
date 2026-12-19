import assert from 'node:assert/strict';
import test from 'node:test';
import { healthCheck } from './index.ts';

test('healthCheck returns ok status for default service', () => {
  const result = healthCheck();
  assert.deepEqual(result, { status: 'ok', service: 'viacubo-service' });
});
