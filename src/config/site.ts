// Fusion preset + client : point d'entrée unique pour les composants.
import { config as client } from './actif';
import { presets } from './presets';

const preset = presets[client.preset];

export const site = {
  ...client,
  preset,
  schemaType: client.identite.schemaType ?? preset.schemaType,
  couleurs: { ...preset.couleurs, ...client.couleurs },
  sections: client.options.sections ?? preset.sections,
  titreLocal: `${client.identite.metier} à ${client.identite.ville}`, // Title & H1 « Métier + Ville »
};
