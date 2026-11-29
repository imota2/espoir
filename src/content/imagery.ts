import type { LocalizedText } from '../i18n/types';

export type ImageKey =
  | 'shore'
  | 'facade'
  | 'forest'
  | 'night'
  | 'field'
  | 'landscape'
  | 'concrete'
  | 'editorial'
  | 'grove'
  | 'lake'
  | 'undergrowth'
  | 'water'
  | 'ridge'
  | 'monolith'
  | 'stair'
  | 'shelf'
  | 'archive'
  | 'volume'
  | 'pages'
  | 'reading'
  | 'library';

interface ImageAsset {
  id: string;
  position?: string;
  description: LocalizedText;
}

/**
 * Art direction: silent architecture, empty landscapes, analog textures.
 * All images are external placeholders from Unsplash. Replace `id` values
 * (or swap for locally hosted files in /public/images) without touching UI code.
 */
const assets: Record<ImageKey, ImageAsset> = {
  shore: { id: 'photo-1518837695005-2083093ee35b', position: '50% 58%', description: { pt: 'Linha de água escura sob uma luz difusa.', fr: 'Ligne d’eau sombre sous une lumière diffuse.' } },
  facade: { id: 'photo-1487958449943-2429e8be8625', position: '50% 50%', description: { pt: 'Fachada de arquitetura moderna em luz neutra.', fr: 'Façade d’architecture moderne en lumière neutre.' } },
  forest: { id: 'photo-1447752875215-b2761acb3c5d', position: '50% 50%', description: { pt: 'Troncos de árvores em penumbra.', fr: 'Troncs d’arbres dans la pénombre.' } },
  night: { id: 'photo-1519681393784-d120267933ba', position: '50% 44%', description: { pt: 'Céu noturno sobre uma paisagem montanhosa.', fr: 'Ciel nocturne au-dessus d’un paysage montagneux.' } },
  field: { id: 'photo-1470252649378-9c29740c9fa8', position: '50% 55%', description: { pt: 'Campo aberto ao entardecer.', fr: 'Champ ouvert au crépuscule.' } },
  landscape: { id: 'photo-1500534623283-312aade485b7', position: '50% 50%', description: { pt: 'Paisagem ampla e vazia.', fr: 'Paysage vaste et vide.' } },
  concrete: { id: 'photo-1511818966892-d7d671e672a2', position: '50% 50%', description: { pt: 'Superfície arquitetônica de linhas rigorosas.', fr: 'Surface architecturale aux lignes rigoureuses.' } },
  editorial: { id: 'photo-1518709268805-4e9042af9f23', position: '50% 50%', description: { pt: 'Interior arquitetônico em sombra suave.', fr: 'Intérieur architectural dans une ombre douce.' } },
  grove: { id: 'photo-1476275466078-4007374ef', position: '50% 50%', description: { pt: 'Vegetação densa em tons apagados.', fr: 'Végétation dense aux tons feutrés.' } },
  lake: { id: 'photo-1493246507139-91e8fad9978e', position: '50% 50%', description: { pt: 'Água parada entre montanhas.', fr: 'Eau calme entre les montagnes.' } },
  undergrowth: { id: 'photo-1500530855697-b586d89ba3ee', position: '50% 50%', description: { pt: 'Caminho estreito entre árvores.', fr: 'Sentier étroit entre les arbres.' } },
  water: { id: 'photo-1433086966358-54859d0ed716', position: '50% 50%', description: { pt: 'Água em movimento sobre pedra.', fr: 'Eau en mouvement sur la pierre.' } },
  ridge: { id: 'photo-1482192596544-9eb780fc7f66', position: '50% 50%', description: { pt: 'Cume de montanha sob luz fria.', fr: 'Crête de montagne sous une lumière froide.' } },
  monolith: { id: 'photo-1518005020951-eccb494ad742', position: '50% 50%', description: { pt: 'Bloco arquitetônico de linhas simples.', fr: 'Volume architectural aux lignes simples.' } },
  stair: { id: 'photo-1524230572899-a752b3835840', position: '50% 50%', description: { pt: 'Escada arquitetônica em perspectiva.', fr: 'Escalier architectural en perspective.' } },
  shelf: { id: 'photo-1497633762265-9d179a990aa6', position: '50% 50%', description: { pt: 'Livros alinhados em uma estante.', fr: 'Livres alignés sur une étagère.' } },
  archive: { id: 'photo-1456324504439-367cee3b3c32', position: '50% 50%', description: { pt: 'Livros antigos sobre uma mesa.', fr: 'Livres anciens sur une table.' } },
  volume: { id: 'photo-1544947950-fa07a98d237f', position: '50% 50%', description: { pt: 'Volume fechado sobre fundo neutro.', fr: 'Volume fermé sur fond neutre.' } },
  pages: { id: 'photo-1516979187457-637abb4f9353', position: '50% 50%', description: { pt: 'Páginas abertas em luz suave.', fr: 'Pages ouvertes en lumière douce.' } },
  reading: { id: 'photo-1507842217343-583bb7270b66', position: '50% 50%', description: { pt: 'Interior de biblioteca com estantes altas.', fr: 'Intérieur de bibliothèque aux hautes étagères.' } },
  library: { id: 'photo-1512820790803-83ca734da794', position: '50% 50%', description: { pt: 'Livros em ordem irregular.', fr: 'Livres en ordre irrégulier.' } },
};

export function imageSrc(key: ImageKey, width = 1400): string {
  const asset = assets[key];
  return `https://images.unsplash.com/${asset.id}?auto=format&fit=crop&w=${width}&q=80`;
}

export function imagePosition(key: ImageKey): string {
  return assets[key].position ?? '50% 50%';
}

export function imageDescription(key: ImageKey, locale: 'pt' | 'fr'): string {
  return assets[key].description[locale];
}
