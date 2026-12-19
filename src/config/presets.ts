import type { Preset, PresetId, SectionId } from './types';

const artisan: SectionId[] = ['hero', 'preuves', 'services', 'realisations', 'zone', 'avis', 'faq', 'contact'];
const cabinet: SectionId[] = ['hero', 'preuves', 'services', 'equipe', 'tarifs', 'zone', 'avis', 'faq', 'contact'];

export const presets: Record<PresetId, Preset> = {
  'chauffage-plomberie-couverture': {
    libelle: 'Chauffage, plomberie, couverture', schemaType: 'Plumber', sections: artisan,
    couleurs: { primaire: '#0b4f8a', accent: '#e8590c', fond: '#ffffff', texte: '#14213d' },
    ctaPrincipal: 'Appeler un artisan',
    questionsFaq: ['Intervenez-vous en urgence ?', 'Quel délai pour un devis ?', 'Êtes-vous certifié RGE ?'],
  },
  'menuiserie-cuisine-poele': {
    libelle: 'Menuiserie, cuisine, poêle', schemaType: 'HomeAndConstructionBusiness', sections: artisan,
    couleurs: { primaire: '#6b3e26', accent: '#d4a017', fond: '#fdfaf6', texte: '#2b1d14' },
    ctaPrincipal: 'Demander un devis',
    questionsFaq: ['Fabriquez-vous sur mesure ?', 'Proposez-vous la pose ?', 'Quel délai de réalisation ?'],
  },
  'renovation-architecte': {
    libelle: 'Rénovation, architecte', schemaType: 'GeneralContractor', sections: artisan,
    couleurs: { primaire: '#2f3e46', accent: '#c9a227', fond: '#ffffff', texte: '#1b262c' },
    ctaPrincipal: 'Parler de mon projet',
    questionsFaq: ['Gérez-vous les démarches administratives ?', 'Coordonnez-vous les corps de métier ?', 'Comment se passe le premier rendez-vous ?'],
  },
  'immobilier-courtage-diagnostic': {
    libelle: 'Immobilier, courtage, diagnostic', schemaType: 'RealEstateAgent', sections: cabinet,
    couleurs: { primaire: '#1d3557', accent: '#e63946', fond: '#ffffff', texte: '#1d1d1f' },
    ctaPrincipal: 'Prendre rendez-vous',
    questionsFaq: ['Quels sont vos honoraires ?', 'Quels secteurs couvrez-vous ?', 'Quels documents préparer ?'],
  },
  'juridique-compta': {
    libelle: 'Juridique, comptabilité', schemaType: 'ProfessionalService', sections: cabinet,
    couleurs: { primaire: '#22333b', accent: '#5e8c61', fond: '#ffffff', texte: '#1a1a1a' },
    ctaPrincipal: 'Prendre rendez-vous',
    questionsFaq: ['Le premier rendez-vous est-il payant ?', 'Travaillez-vous à distance ?', 'Quels documents apporter ?'],
  },
  'restaurant-hotel': {
    libelle: 'Restaurant, hôtel', schemaType: 'Restaurant',
    sections: ['hero', 'preuves', 'tarifs', 'realisations', 'avis', 'zone', 'faq', 'contact'],
    couleurs: { primaire: '#7a1f2b', accent: '#e0a458', fond: '#fffaf3', texte: '#2a1a1a' },
    ctaPrincipal: 'Réserver une table',
    questionsFaq: ['Faut-il réserver ?', 'Proposez-vous des plats végétariens ?', 'Le restaurant est-il accessible PMR ?'],
  },
  'sante-veto-optique': {
    libelle: 'Santé, vétérinaire, optique', schemaType: 'MedicalBusiness', sections: cabinet,
    couleurs: { primaire: '#00668a', accent: '#2a9d8f', fond: '#ffffff', texte: '#12263a' },
    ctaPrincipal: 'Prendre rendez-vous',
    questionsFaq: ['Comment prendre rendez-vous ?', 'Acceptez-vous la carte Vitale / le tiers payant ?', 'Le cabinet est-il accessible PMR ?'],
  },
  'auto-carrosserie-stockage': {
    libelle: 'Garage, carrosserie, stockage', schemaType: 'AutoRepair', sections: artisan,
    couleurs: { primaire: '#1f1f1f', accent: '#d62828', fond: '#ffffff', texte: '#111111' },
    ctaPrincipal: 'Demander un devis',
    questionsFaq: ['Êtes-vous agréé par les assurances ?', 'Prêtez-vous un véhicule ?', 'Quel délai pour une réparation ?'],
  },
  'commerce-boutique': {
    libelle: 'Commerce, boutique', schemaType: 'Store',
    sections: ['hero', 'preuves', 'services', 'contact', 'avis', 'faq'],
    couleurs: { primaire: '#3b2417', accent: '#b8862b', fond: '#fbf6ee', texte: '#2a1a10' },
    ctaPrincipal: 'Appeler la boutique',
    questionsFaq: ['Où se trouve la boutique ?', "Quels sont les horaires d'ouverture ?", 'Comment vous contacter ?'],
  },
  'piscine-paysage': {
    libelle: 'Piscine, paysage', schemaType: 'HomeAndConstructionBusiness', sections: artisan,
    couleurs: { primaire: '#1b6b4f', accent: '#0096c7', fond: '#ffffff', texte: '#13281f' },
    ctaPrincipal: 'Demander un devis',
    questionsFaq: ["Proposez-vous l'entretien à l'année ?", 'Faites-vous la conception ?', 'Quelle période pour les travaux ?'],
  },
};
