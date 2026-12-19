export function healthCheck(serviceName = 'viacubo-service'): { status: 'ok'; service: string } {
  return { status: 'ok', service: serviceName };
}
