// DÉMO fictive (restaurant, adresse et numéro inventés, plage ARCEP fiction). Aucun avis.
import type { ClientConfig } from '../types';

const config: ClientConfig = {
  preset: 'restaurant-hotel',
  site: { url: 'https://demo-restaurant.indexmap.fr' },
  identite: {
    nom: 'Démo Table de la Baie', metier: 'Restaurant', ville: 'Avranches',
    slogan: 'Cuisine de saison face à la baie du Mont-Saint-Michel.',
    description: 'Restaurant de démonstration IndexMap : cuisine de saison et produits locaux à Avranches.',
  },
  nap: {
    nom: 'Démo Table de la Baie',
    adresse: { rue: '2 place de l’Exemple', codePostal: '50300', ville: 'Avranches', pays: 'FR' },
    telephone: '02 61 91 00 02', telephoneIntl: '+33261910002',
    geo: { lat: 48.6847, lng: -1.3567 },
  },
  horaires: [
    { jours: ['mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], ouverture: '12:00', fermeture: '14:00' },
    { jours: ['vendredi', 'samedi'], ouverture: '19:00', fermeture: '22:00' },
  ],
  zone: { rayonKm: 20, villes: ['Avranches', 'Ducey-Les Chéris', 'Pontorson', 'Marcey-les-Grèves'], pagesVilles: false },
  services: [
    { slug: 'privatisation', titre: 'Privatisation et groupes', resume: 'Repas de famille, séminaires : salle privatisable (démo).' },
  ],
  tarifs: [
    { titre: 'Menus (démo)', lignes: [{ libelle: 'Menu du midi', prix: '00 €', detail: 'Prix de démonstration à remplacer' }, { libelle: 'Menu découverte', prix: '00 €' }] },
    { titre: 'À la carte (démo)', lignes: [{ libelle: 'Plat du jour', prix: '00 €' }, { libelle: 'Dessert maison', prix: '00 €' }] },
  ],
  realisations: [
    { src: 'demos/restaurant-salle.jpg', alt: 'Illustration de démonstration de la salle', titre: 'La salle (démo)' },
    { src: 'demos/restaurant-plat.jpg', alt: 'Illustration de démonstration d’un plat', titre: 'Un plat (démo)' },
  ],
  faq: [{ question: 'Faut-il réserver ?', reponse: 'Réponse de démonstration : à remplacer par la réponse réelle du client.' }],
  avis: [],
  photos: { hero: { src: 'demos/restaurant-hero.jpg', alt: 'Illustration de démonstration pour un restaurant à Avranches' } },
  liens: {},
  juridique: {
    raisonSociale: 'Démo Table de la Baie (entreprise fictive)', formeJuridique: 'SARL', siret: '000 000 000 00000 (fictif)',
    directeurPublication: 'Démo IndexMap',
    hebergeur: { nom: 'Cloudflare, Inc.', adresse: '101 Townsend St, San Francisco, CA 94107, États-Unis' },
  },
  options: { heroAnime: false, devis: false },
};
export default config;
