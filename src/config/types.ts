// Types du template IndexMap : toute donnée client passe par ClientConfig.
export type PresetId =
  | 'chauffage-plomberie-couverture' | 'menuiserie-cuisine-poele' | 'renovation-architecte'
  | 'immobilier-courtage-diagnostic' | 'juridique-compta' | 'restaurant-hotel'
  | 'sante-veto-optique' | 'auto-carrosserie-stockage' | 'piscine-paysage' | 'commerce-boutique';

export type SectionId =
  | 'hero' | 'preuves' | 'services' | 'realisations' | 'zone' | 'tarifs'
  | 'equipe' | 'faq' | 'avis' | 'contact';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

/** src : chemin relatif à src/assets/ (ex. 'clients/hero.jpg'), converti en AVIF/WebP au build. */
export interface Image { src: string; alt: string }
export interface Couleurs { primaire: string; accent: string; fond: string; texte: string }
export interface Faq { question: string; reponse: string }
export interface Creneau { jours: Jour[]; ouverture: string; fermeture: string } // "08:00"

export interface Service {
  slug: string;            // URL : /services/<slug>/
  titre: string;
  resume: string;          // 1-2 phrases (cartes + meta description)
  description?: string;    // texte de la page service
  prix?: string;           // uniquement un prix réel communiqué par le client
  image?: Image;
  faq?: Faq[];
}

/** Avis réel uniquement : copié depuis une source publique vérifiable. */
export interface Avis { auteur: string; note: 1 | 2 | 3 | 4 | 5; texte: string; date: string; source: string }

export interface ClientConfig {
  preset: PresetId;
  site: { url: string };                       // https://www.exemple.fr (sans / final)
  identite: {
    nom: string; metier: string; ville: string;
    slogan?: string; description: string;
    schemaType?: string;                        // surcharge le sous-type LocalBusiness du preset
    logo?: Image;
  };
  /** NAP strictement identique à la fiche Google Business Profile. */
  nap: {
    nom: string;
    adresse: { rue: string; codePostal: string; ville: string; pays: 'FR' };
    telephone: string; telephoneIntl: string; email?: string;
    geo?: { lat: number; lng: number };
  };
  horaires: Creneau[];
  horairesNote?: string;                         // ex. « Urgences 7j/7 »
  zone: { rayonKm: number; villes: string[]; pagesVilles: boolean };
  services: Service[];
  realisations?: (Image & { titre: string })[];
  tarifs?: { titre: string; lignes: { libelle: string; prix: string; detail?: string }[] }[];
  equipe?: { nom: string; role: string; photo?: Image }[];
  faq: Faq[];
  avis: Avis[];
  preuves?: string[];                            // labels, certifications, années d'expérience (réels)
  photos: { hero?: Image };
  couleurs?: Partial<Couleurs>;
  liens: { googleBusiness?: string; facebook?: string; instagram?: string; linkedin?: string };
  juridique: {
    raisonSociale: string; formeJuridique: string; siret: string;
    rcsOuRm?: string; capital?: string; tva?: string;
    directeurPublication: string;
    assurance?: string;                          // décennale / RC pro : assureur + zone
    mentionsMetier?: string;                     // ordre, carte T, ORIAS…
    hebergeur: { nom: string; adresse: string; telephone?: string };
  };
  options: {
    heroAnime: boolean;                          // false par défaut
    devis: boolean;                              // module Pages Function + Turnstile
    turnstileSiteKey?: string;                   // clé publique uniquement
    sections?: SectionId[];                      // remplace l'ordre du preset
  };
}

export interface Preset {
  libelle: string;
  schemaType: string;
  sections: SectionId[];
  couleurs: Couleurs;
  ctaPrincipal: string;
  questionsFaq: string[];                        // suggestions : réponses à fournir par le client
}
