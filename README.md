# Template IndexMap — sites vitrines Astro (SEO local × GEO)

Astro 7 (100 % statique) + Tailwind 4 + TypeScript. Zéro CMS, zéro BDD, zéro cookie par défaut. Déploiement Cloudflare Pages, domaine OVHcloud.

## Nouveau client en 30 minutes

1. **Créer le dépôt** (2 min) : GitHub → « Use this template » → dépôt privé `site-<client>`.
2. **Remplir `src/config/client.ts`** (15 min) depuis la FICHE_BRIEF :
   - `preset` : un des 9 presets de `src/config/presets.ts` (sous-type Schema.org, sections, couleurs, FAQ suggérées).
   - `nap` : **copier-coller exact de la fiche Google Business Profile** (nom, adresse, téléphone).
   - `services` : 1 page générée par service (`/services/<slug>/`). `zone.pagesVilles: true` crée 1 page par ville.
   - `avis` : uniquement des avis réels, avec l'URL de la source. Jamais d'avis inventé.
   - Une info manque ? Laisser `[À COMPLÉTER PAR LE CLIENT]` : le build l'affiche en avertissement.
3. **Photos** (5 min) : déposer les JPG/PNG dans `src/assets/clients/` et indiquer `src: 'clients/photo.jpg'` + `alt` en français. Conversion AVIF/WebP et dimensions automatiques.
4. **Vérifier** (3 min) : `npm ci && npm run build` → 0 erreur, aucun avertissement `[À COMPLÉTER]`.
5. **Déployer** (5 min) : Cloudflare → Workers & Pages → Pages → connecter le dépôt. Build : `npm run build`, sortie : `dist`, variable `NODE_VERSION=22`. Puis « Custom domains » → ajouter le domaine et créer chez OVHcloud le CNAME `www` indiqué (ou déléguer les DNS à Cloudflare).

## Démos (générées uniquement par config)

`npm run demo:plombier` et `npm run demo:restaurant` (sorties `dist-demo-*`). Sur Cloudflare : variable `DEMO=plombier` ou `DEMO=restaurant`. Entreprises, adresses et numéros fictifs (plage ARCEP réservée à la fiction), aucun avis.

## Options (`options` dans client.ts)

| Option | Défaut | Effet |
|---|---|---|
| `heroAnime` | `false` | Dégradé CSS lent derrière le hero, coupé si `prefers-reduced-motion`. |
| `sections` | preset | Ordre / choix des sections de l'accueil. |
| `devis` | `false` | Formulaire de devis + Pages Function `functions/api/devis.ts`. |

### Activer le module devis

1. Cloudflare → Turnstile → créer un widget → clé publique dans `options.turnstileSiteKey`, `devis: true`.
2. Pages → Settings → Variables : `DEVIS_ACTIF=1`, secret `TURNSTILE_SECRET`.
3. Rate limit (conseillé) : créer un namespace KV et le lier sous le nom `RATE_LIMIT`.
4. Stockage Neon (seulement si demandé) : secret `NEON_DATABASE_URL`, `STOCKAGE_NEON=1`, puis :
   `CREATE TABLE demandes_devis (id serial PRIMARY KEY, cree_le timestamptz DEFAULT now(), nom text NOT NULL, telephone text NOT NULL, email text, commune text, message text NOT NULL);`
   Sans Neon, la fonction valide et filtre mais ne conserve rien : brancher un envoi d'e-mail avant mise en production.

La CSP (`dist/_headers`, générée au build) n'autorise `challenges.cloudflare.com` que si `devis: true`.

## Checklist avant mise en ligne (Catégorie B)

- [ ] Build sans erreur ni avertissement `[À COMPLÉTER PAR LE CLIENT]`.
- [ ] NAP identique caractère pour caractère à la fiche Google.
- [ ] Mentions légales : SIRET, médiateur, assurance décennale si artisan du bâtiment.
- [ ] Test mobile 375 px : bouton Appeler fonctionnel, barre basse visible.
- [ ] Rich Results Test Google sur l'accueil et une page service.
- [ ] En-têtes : securityheaders.com → A minimum.
- [ ] Sitemap envoyé dans Google Search Console.

## Structure

```
src/config/   client.ts (seul fichier client) · presets.ts · types.ts · site.ts · actif.ts · demos/
src/components/  Hero, Preuves, Services, Realisations, Zone, Tarifs, Equipe, Faq, Avis, Contact, Devis, BarreMobile, Header, Footer
src/pages/    accueil, services/[slug], zone/[ville], contact, mentions-legales, confidentialite, merci, 404, robots.txt, theme.css
functions/api/devis.ts   Pages Function (inactive par défaut)
```

## Sécurité

CSP stricte sans `unsafe-inline` (couleurs servies par `/theme.css`, script unique `/reveal.js`), HSTS, nosniff, `frame-ancestors 'none'`, Permissions-Policy restrictive. `npm audit` : 1 alerte modérée (css-what via svgo, utilisé seulement au build sur nos propres SVG, sans impact sur le site publié).
