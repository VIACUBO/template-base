import { describe, expect, it } from 'vitest';
import { healthCheck } from './index.js';

describe('healthCheck', () => {
  it('returns ok status for default service', () => {
    expect(healthCheck()).toEqual({
      status: 'ok',
      service: 'viacubo-service',
    });
  });

  it('normalizes custom service names and falls back when blank', () => {
    expect(healthCheck('  billing-api  ')).toEqual({
      status: 'ok',
      service: 'billing-api',
    });
    expect(healthCheck('   ')).toEqual({
      status: 'ok',
      service: 'viacubo-service',
    });
  });
});
