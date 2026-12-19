// Génère dist/_headers (Cloudflare Pages). Turnstile n'est autorisé que si le module devis est actif.
import type { ClientConfig } from './types';

export function genererHeaders(c: ClientConfig): string {
  const ts = c.options.devis ? ' https://challenges.cloudflare.com' : '';
  const csp = [
    "default-src 'self'", `script-src 'self'${ts}`, "style-src 'self'", "img-src 'self' data:",
    "font-src 'self'", "connect-src 'self'", `frame-src${ts || " 'none'"}`, "object-src 'none'",
    "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", 'upgrade-insecure-requests',
  ].join('; ');
  return `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
`;
}
