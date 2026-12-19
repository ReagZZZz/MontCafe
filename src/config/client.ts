// Seul fichier à modifier par client. Les [À COMPLÉTER PAR LE CLIENT] bloquent la mise en ligne (voir README).
// Client : MontCafé (SAS MONTCAFÉ), torréfacteur artisanal, Avranches. Source : FICHE_BRIEF du 19/12/2026.
import type { ClientConfig } from './types';

const A = '[À COMPLÉTER PAR LE CLIENT]';
const INSTAGRAM = 'https://www.instagram.com/montcafe_avranches/';
const FACEBOOK = 'https://www.facebook.com/profile.php?id=61582421259569';

export const client: ClientConfig = {
  preset: 'commerce-boutique',
  // Domaine définitif inconnu : URL Cloudflare Pages en attendant.
  site: { url: 'https://montcafe-indexmap.pages.dev' },
  identite: {
    nom: 'MontCafé', metier: 'Torréfacteur artisanal', ville: 'Avranches',
    slogan: 'Au cœur d’Avranches, 3-5 Place Saint-Aubert : café fraîchement torréfié, en grains ou moulu à la demande selon votre cafetière. Noté 5,0/5 sur Google.',
    description: 'MontCafé, torréfacteur artisanal au 3-5 Place Saint-Aubert à Avranches (50). Café fraîchement torréfié en boutique, en grains ou moulu à la demande, et conseils personnalisés.',
  },
  // NAP identique à la fiche Google Business Profile. E-mail et coordonnées GPS : à fournir (non inventés).
  nap: {
    nom: 'MontCafé',
    adresse: { rue: '3-5 Place Saint-Aubert', codePostal: '50300', ville: 'Avranches', pays: 'FR' },
    telephone: '02 33 60 37 99', telephoneIntl: '+33233603799',
  },
  // Horaires fournis dans le brief : à confirmer si besoin avec la fiche Google.
  horaires: [
    { jours: ['mardi', 'vendredi'], ouverture: '10:00', fermeture: '12:30' },
    { jours: ['mardi', 'vendredi'], ouverture: '13:30', fermeture: '19:00' },
    { jours: ['mercredi', 'jeudi'], ouverture: '13:30', fermeture: '19:00' },
    { jours: ['samedi'], ouverture: '08:30', fermeture: '13:30' },
    { jours: ['samedi'], ouverture: '15:00', fermeture: '19:00' },
  ],
  horairesNote: 'Fermé le lundi et le dimanche.',
  zone: { rayonKm: 20, villes: ['Avranches', 'Ducey-Les Chéris', 'Pontorson', 'Saint-Quentin-sur-le-Homme', 'Marcey-les-Grèves', 'Sartilly-Baie-Bocage'], pagesVilles: false },
  // Zéro boutique en ligne, zéro prix, zéro origine inventée.
  services: [
    {
      slug: 'cafes-fraichement-torrefies', titre: 'Cafés fraîchement torréfiés',
      resume: 'Torréfiés à Avranches et vendus en boutique, en grains ou moulus sur mesure selon votre cafetière.',
      description: 'MontCafé torréfie son café de façon artisanale et le vend directement en boutique, Place Saint-Aubert à Avranches.\n\nVous repartez avec votre café en grains, ou moulu à la demande avec une mouture adaptée à votre cafetière.',
    },
    {
      slug: 'conseils-en-boutique', titre: 'Conseils personnalisés en boutique',
      resume: 'Vos goûts, votre machine, votre façon de boire le café : on vous aide à choisir en boutique.',
    },
    {
      slug: 'autres-produits', titre: `Thés, chocolats, accessoires ou offre professionnels ${A}`,
      resume: `${A} Préciser ce que MontCafé propose (thés, chocolats, accessoires, offre cafés-restaurants) ou supprimer ce service.`,
    },
  ],
  faq: [
    { question: 'Où se trouve MontCafé à Avranches ?', reponse: 'MontCafé est situé au 3-5 Place Saint-Aubert, 50300 Avranches, dans le centre-ville. L’itinéraire Google Maps est disponible sur ce site.' },
    { question: 'Quels sont les horaires d’ouverture de MontCafé ?', reponse: 'La boutique est ouverte le mardi et le vendredi de 10h à 12h30 et de 13h30 à 19h, le mercredi et le jeudi de 13h30 à 19h, et le samedi de 8h30 à 13h30 et de 15h à 19h. Elle est fermée le lundi et le dimanche.' },
    { question: 'Peut-on faire moudre son café sur place ?', reponse: 'Oui. Les cafés de MontCafé sont moulus à la demande en boutique, avec une mouture adaptée à votre cafetière.' },
    { question: 'Proposez-vous du café en grains ?', reponse: 'Oui. Les cafés fraîchement torréfiés par MontCafé sont disponibles en grains, ou moulus sur place si vous le préférez.' },
    { question: 'Comment suivre les arrivages et l’actualité de MontCafé ?', reponse: 'Suivez MontCafé sur Instagram (@montcafe_avranches) et sur Facebook. Vous pouvez aussi appeler le 02 33 60 37 99 pour savoir ce qui est disponible.' },
    { question: 'Comment contacter MontCafé ?', reponse: 'Par téléphone au 02 33 60 37 99, en boutique au 3-5 Place Saint-Aubert à Avranches pendant les horaires d’ouverture, ou via Instagram et Facebook.' },
  ],
  // Avis : aucun texte copié tant que le client n'a pas validé des avis Google réels (note 5,0/5 affichée en preuve).
  avis: [],
  preuves: ['Noté 5,0/5 sur Google', 'Torréfaction artisanale à Avranches', 'En grains ou moulu à la demande'],
  photos: {}, // [À COMPLÉTER PAR LE CLIENT] : photo réelle de la boutique -> src/assets/clients/boutique.jpg
  liens: { instagram: INSTAGRAM, facebook: FACEBOOK },
  juridique: {
    raisonSociale: 'SAS MONTCAFÉ', formeJuridique: 'Société par actions simplifiée (SAS)',
    siret: '941 369 209 00015', rcsOuRm: 'RCS Coutances 941 369 209 · Code NAF 1083Z',
    capital: A, tva: A,
    directeurPublication: 'Laurent Masotta, dirigeant',
    // Site servi par Cloudflare Pages (projet montcafe-indexmap). Si migration vers Netlify : Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis.
    hebergeur: { nom: 'Cloudflare, Inc.', adresse: '101 Townsend St, San Francisco, CA 94107, États-Unis' },
  },
  options: { heroAnime: false, devis: false },
};
