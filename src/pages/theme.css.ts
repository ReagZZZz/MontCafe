// Couleurs client compilées en fichier statique (compatible CSP sans 'unsafe-inline').
import type { APIRoute } from 'astro';
import { site } from '@/config/site';

const c = site.couleurs;
export const GET: APIRoute = () =>
  new Response(`:root{--c-primaire:${c.primaire};--c-accent:${c.accent};--c-fond:${c.fond};--c-texte:${c.texte}}`,
    { headers: { 'Content-Type': 'text/css' } });
