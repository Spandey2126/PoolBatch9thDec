export function numberFromEnv(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${name} must be a positive number. Received: ${raw}`);
  }
  return value;
}

export function requireSafeTarget(baseUrl: string): void {
  const allowed = process.env.ALLOW_PUBLIC_DEMO_TESTS === 'true';
  const host = new URL(baseUrl).hostname;
  const knownDemo = host === 'demo.owasp-juice.shop' || host === 'localhost' || host === '127.0.0.1';
  if (!knownDemo || (!allowed && host === 'demo.owasp-juice.shop')) {
    throw new Error(
      `Refusing to run against ${host}. Use localhost/127.0.0.1, or set ALLOW_PUBLIC_DEMO_TESTS=true for the official demo.`
    );
  }
}
