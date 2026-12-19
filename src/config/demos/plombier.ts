// DÉMO fictive (entreprise, adresse et numéro inventés, numéro de la plage ARCEP réservée à la fiction). Aucun avis.
import type { ClientConfig } from '../types';

const config: ClientConfig = {
  preset: 'chauffage-plomberie-couverture',
  site: { url: 'https://demo-plombier.indexmap.fr' },
  identite: {
    nom: 'Démo Plomberie de la Baie', metier: 'Plombier chauffagiste', ville: 'Avranches',
    slogan: 'Dépannage, chauffage et salle de bain à Avranches et dans le Sud-Manche.',
    description: 'Entreprise de démonstration IndexMap : plomberie, chauffage et rénovation de salles de bain autour d’Avranches.',
  },
  nap: {
    nom: 'Démo Plomberie de la Baie',
    adresse: { rue: '1 rue de l’Exemple', codePostal: '50300', ville: 'Avranches', pays: 'FR' },
    telephone: '02 61 91 00 01', telephoneIntl: '+33261910001', email: 'contact@demo-plombier.indexmap.fr',
    geo: { lat: 48.6844, lng: -1.3569 },
  },
  horaires: [{ jours: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'], ouverture: '08:00', fermeture: '18:00' }],
  horairesNote: 'Démo : exemple de mention « dépannage le samedi matin ».',
  zone: { rayonKm: 20, villes: ['Avranches', 'Ducey-Les Chéris', 'Pontorson', 'Saint-Quentin-sur-le-Homme', 'Marcey-les-Grèves', 'Sartilly-Baie-Bocage'], pagesVilles: true },
  services: [
    { slug: 'depannage-plomberie', titre: 'Dépannage plomberie', resume: 'Fuite, WC bouché, chauffe-eau en panne : intervention rapide autour d’Avranches.',
      description: 'Texte de démonstration : décrivez ici les interventions réellement proposées.\n\nChaque service obtient sa propre page optimisée « Service + Ville ».',
      faq: [{ question: 'Intervenez-vous le week-end ?', reponse: 'Réponse de démonstration : à remplacer par la réponse réelle du client.' }] },
    { slug: 'chauffage', titre: 'Installation et entretien de chaudière', resume: 'Pose, entretien annuel et remplacement de chaudières et pompes à chaleur.',
      image: { src: 'demos/plombier-chaudiere.jpg', alt: 'Illustration de démonstration pour le service chauffage' } },
    { slug: 'salle-de-bain', titre: 'Rénovation de salle de bain', resume: 'Douche à l’italienne, remplacement de baignoire, adaptation PMR.',
      image: { src: 'demos/plombier-salle-de-bain.jpg', alt: 'Illustration de démonstration pour la rénovation de salle de bain' } },
  ],
  realisations: [
    { src: 'demos/plombier-salle-de-bain.jpg', alt: 'Illustration de démonstration de réalisation', titre: 'Exemple de réalisation (démo)' },
  ],
  faq: [{ question: 'Le devis est-il gratuit ?', reponse: 'Réponse de démonstration : à remplacer par la réponse réelle du client.' }],
  avis: [],
  preuves: ['Démo : label réel du client', 'Démo : années d’expérience réelles'],
  photos: { hero: { src: 'demos/plombier-hero.jpg', alt: 'Illustration de démonstration pour un plombier à Avranches' } },
  liens: {},
  juridique: {
    raisonSociale: 'Démo Plomberie de la Baie (entreprise fictive)', formeJuridique: 'EI', siret: '000 000 000 00000 (fictif)',
    directeurPublication: 'Démo IndexMap',
    hebergeur: { nom: 'Cloudflare, Inc.', adresse: '101 Townsend St, San Francisco, CA 94107, États-Unis' },
  },
  options: { heroAnime: true, devis: false },
};
export default config;
