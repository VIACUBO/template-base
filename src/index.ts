export interface HealthCheckResult {
  readonly status: 'ok';
  readonly service: string;
}

export function healthCheck(serviceName = 'viacubo-service'): HealthCheckResult {
  const normalized = serviceName.trim();
  return {
    status: 'ok',
    service: normalized.length > 0 ? normalized : 'viacubo-service',
  };
}
