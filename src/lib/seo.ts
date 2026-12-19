import { site } from '@/config/site';
import type { Creneau, Faq, Jour } from '@/config/types';

const JOURS: Record<Jour, string> = {
  lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday',
  vendredi: 'Friday', samedi: 'Saturday', dimanche: 'Sunday',
};
export const url = (chemin = '/') => new URL(chemin, site.site.url + '/').href;
export const idEntreprise = url('/#entreprise');
export const telHref = `tel:${site.nap.telephoneIntl.replace(/[^\d+]/g, '')}`;

export const formatCreneau = (c: Creneau) =>
  `${c.jours.map((j) => j[0]!.toUpperCase() + j.slice(1)).join(', ')} : ${c.ouverture} – ${c.fermeture}`;

export function localBusiness() {
  const n = site.nap;
  const sameAs = Object.values(site.liens).filter(Boolean);
  return {
    '@context': 'https://schema.org', '@type': site.schemaType, '@id': idEntreprise,
    name: n.nom, url: url(), telephone: n.telephoneIntl, ...(n.email && { email: n.email }),
    description: site.identite.description,
    address: { '@type': 'PostalAddress', streetAddress: n.adresse.rue, postalCode: n.adresse.codePostal, addressLocality: n.adresse.ville, addressCountry: n.adresse.pays },
    ...(n.geo && {
      geo: { '@type': 'GeoCoordinates', latitude: n.geo.lat, longitude: n.geo.lng },
      areaServed: [
        { '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', latitude: n.geo.lat, longitude: n.geo.lng }, geoRadius: site.zone.rayonKm * 1000 },
        ...site.zone.villes.map((v) => ({ '@type': 'City', name: v })),
      ],
    }),
    ...(!n.geo && { areaServed: site.zone.villes.map((v) => ({ '@type': 'City', name: v })) }),
    ...(site.horaires.length && {
      openingHoursSpecification: site.horaires.map((c) => ({
        '@type': 'OpeningHoursSpecification', dayOfWeek: c.jours.map((j) => `https://schema.org/${JOURS[j]}`), opens: c.ouverture, closes: c.fermeture,
      })),
    }),
    ...(sameAs.length && { sameAs }),
    // Avis réels et sourcés uniquement, jamais d'aggregateRating auto-déclaré.
    ...(site.avis.length && {
      review: site.avis.map((a) => ({
        '@type': 'Review', author: { '@type': 'Person', name: a.auteur }, datePublished: a.date, reviewBody: a.texte,
        reviewRating: { '@type': 'Rating', ratingValue: a.note, bestRating: 5 },
      })),
    }),
  };
}

export const faqPage = (faq: Faq[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.reponse } })),
});

export const fil = (etapes: { nom: string; chemin: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [{ nom: 'Accueil', chemin: '/' }, ...etapes].map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.nom, item: url(e.chemin) })),
});

/** FAQ GEO calculée depuis la config (vraie par construction) + FAQ du client. */
export function faqAccueil(): Faq[] {
  const zone: Faq = {
    question: `Quelle zone desservez-vous autour de ${site.identite.ville} ?`,
    reponse: `${site.nap.nom} intervient à ${site.identite.ville} et dans un rayon de ${site.zone.rayonKm} km : ${site.zone.villes.join(', ')}.`,
  };
  return site.sections.includes('zone') ? [...site.faq, zone] : site.faq; // commerce : pas de « zone d'intervention »
}

export const slugVille = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
