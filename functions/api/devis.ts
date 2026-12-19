// Cloudflare Pages Function : réception des demandes de devis.
// Inactif tant que DEVIS_ACTIF ≠ "1". Secrets (tableau de bord Cloudflare, jamais dans le code) :
//   TURNSTILE_SECRET (obligatoire) · NEON_DATABASE_URL + STOCKAGE_NEON="1" (optionnel)
// Binding KV optionnel RATE_LIMIT : 5 envois / 10 min / IP.

interface KV { get(k: string): Promise<string | null>; put(k: string, v: string, o?: { expirationTtl: number }): Promise<void> }
interface Env { DEVIS_ACTIF?: string; TURNSTILE_SECRET?: string; NEON_DATABASE_URL?: string; STOCKAGE_NEON?: string; RATE_LIMIT?: KV }
interface Ctx { request: Request; env: Env }

const LIMITES = { nom: 80, telephone: 20, email: 120, commune: 80, message: 2000 } as const;
type Champ = keyof typeof LIMITES;

const page = (statut: number, texte: string) =>
  new Response(`<!doctype html><html lang="fr"><meta charset="utf-8"><title>Demande de devis</title><p>${texte}</p><p><a href="/contact/">Retour</a></p></html>`,
    { status: statut, headers: { 'Content-Type': 'text/html; charset=utf-8' } });

// Supprime balises et caractères de contrôle, borne la longueur.
const nettoyer = (v: FormDataEntryValue | null, max: number) =>
  typeof v === 'string' ? v.replace(/<[^>]*>/g, '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '';

export const onRequestPost = async ({ request, env }: Ctx): Promise<Response> => {
  if (env.DEVIS_ACTIF !== '1' || !env.TURNSTILE_SECRET) return new Response('Not found', { status: 404 });
  const origine = request.headers.get('Origin');
  if (origine && origine !== new URL(request.url).origin) return page(403, 'Origine refusée.');

  const ip = request.headers.get('CF-Connecting-IP') ?? '0';
  if (env.RATE_LIMIT) {
    const cle = `devis:${ip}`;
    const n = Number((await env.RATE_LIMIT.get(cle)) ?? 0);
    if (n >= 5) return page(429, 'Trop de demandes, merci de réessayer plus tard ou de nous appeler.');
    await env.RATE_LIMIT.put(cle, String(n + 1), { expirationTtl: 600 });
  }

  const f = await request.formData();
  if (nettoyer(f.get('site_web'), 10)) return Response.redirect(new URL('/merci/', request.url).href, 303); // honeypot

  const d = Object.fromEntries((Object.keys(LIMITES) as Champ[]).map((k) => [k, nettoyer(f.get(k), LIMITES[k])])) as Record<Champ, string>;
  const valide = d.nom.length >= 2 && /^[+\d][\d .-]{8,19}$/.test(d.telephone) && d.message.length >= 5
    && (!d.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) && f.get('consentement') === 'on';
  if (!valide) return page(400, 'Formulaire incomplet ou invalide.');

  const ts = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: nettoyer(f.get('cf-turnstile-response'), 2048), remoteip: ip }),
  }).then((r) => r.json() as Promise<{ success: boolean }>).catch(() => ({ success: false }));
  if (!ts.success) return page(403, 'Vérification anti-spam échouée.');

  if (env.STOCKAGE_NEON === '1' && env.NEON_DATABASE_URL) {
    // API HTTP Neon, requête paramétrée (aucune concaténation SQL).
    const hote = new URL(env.NEON_DATABASE_URL).hostname;
    const r = await fetch(`https://${hote}/sql`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Neon-Connection-String': env.NEON_DATABASE_URL },
      body: JSON.stringify({
        query: 'INSERT INTO demandes_devis (nom, telephone, email, commune, message) VALUES ($1, $2, $3, $4, $5)',
        params: [d.nom, d.telephone, d.email || null, d.commune || null, d.message],
      }),
    });
    if (!r.ok) return page(502, 'Erreur temporaire, merci de nous appeler.');
  }
  return Response.redirect(new URL('/merci/', request.url).href, 303);
};
