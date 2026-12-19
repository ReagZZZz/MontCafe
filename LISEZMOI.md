# Site vitrine MontCafé — IndexMap

Torréfacteur artisanal, 3-5 Place Saint-Aubert, 50300 Avranches.
HTML5 + Tailwind CSS précompilé (`assets/styles.css`, 17 Ko, 4,4 Ko gzip). Zéro JavaScript, zéro cookie, aucun service tiers chargé.
Lighthouse mobile (19/12/2026, en local) : Performance 100, Accessibilité 100, Bonnes pratiques 100, SEO 100, sur les deux pages.

## Déployer sur Netlify
Glisser-déposer le dossier entier sur https://app.netlify.com/drop (ou dans le compte Netlify du client). Aucune étape de build.
`src/` et `package.json` ne servent que si l'on modifie des classes Tailwind : `npm install && npm run css`.

## Fichiers
- `index.html` : header, hero, En boutique, Horaires/accès/réseaux, FAQ (6 questions), footer + JSON-LD Store (LocalBusiness) et FAQPage.
- `mentions-legales.html` : mentions LCEN, hébergeur Netlify, données personnelles, cookies, médiateur.
- `assets/styles.css`, `_headers` (sécurité + cache), `robots.txt`.

## Checklist avant mise en ligne (Catégorie B)
1. Remplacer tous les marqueurs : `grep -rn "À CONFIRMER\|PHOTO BOUTIQUE" *.html` ne doit plus rien renvoyer.
   Restent : e-mail, carte « Thés, chocolats… », capital social, TVA intracommunautaire, téléphone de Netlify, médiateur de la consommation, photo de la boutique.
2. NAP identique au caractère près à la fiche Google : « MontCafé », « 3-5 Place Saint-Aubert, 50300 Avranches », « 02 33 60 37 99 ». Horaires identiques à la fiche.
3. Photo réelle de la boutique en WebP (< 150 Ko) avec `width`/`height` (code prêt en commentaire dans le hero).
4. Domaine connu : ajouter `<link rel="canonical">`, `og:url`, `"url"` dans le JSON-LD, un `sitemap.xml` et sa ligne dans `robots.txt`. Ajouter aussi `"geo"` (coordonnées du point Google) et `"email"`.
5. JSON-LD : 0 erreur sur https://validator.schema.org et https://search.google.com/test/rich-results.
6. FAQ : toute modification se fait dans le HTML ET dans le JSON-LD (texte identique).
7. Test sur un vrai mobile : boutons Appeler (header, hero, barre fixe) et Itinéraire ; liens Instagram et Facebook.
8. PageSpeed Insights mobile ≥ 90 sur l'URL de production ; aucun cookie dans l'onglet Application de Chrome.
9. Propriété client : domaine et compte Netlify au nom de SAS MONTCAFÉ, HTTPS actif, site déclaré dans Search Console et ajouté à la fiche Google.
