// Favicon généré : initiale du client sur sa couleur primaire.
import type { APIRoute } from 'astro';
import { site } from '@/config/site';

const lettre = site.identite.nom.replace(/^Démo\s+/, '').charAt(0).toUpperCase().replace(/[<&>"]/g, '');
export const GET: APIRoute = () =>
  new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="${site.couleurs.primaire}"/><text x="16" y="23" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">${lettre}</text></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } });
