export interface Painting {
  id: string
  title: string
  artist: string
  year: string
  description: string
  // Color palette representing the painting
  colors: string[]
  accentColor: string
  width: number
  height: number
}

export const PAINTINGS: Painting[] = [
  {
    id: 'starry-night',
    title: 'La Nuit Étoilée',
    artist: 'Vincent van Gogh',
    year: '1889',
    description: 'Un chef-d\'œuvre tourbillonnant de ciel nocturne bleu et or, représentant la vue depuis sa chambre à Saint-Rémy-de-Provence.',
    colors: ['#0a1a4a', '#1a3a7a', '#2a5aaa', '#f0c040', '#ffffff', '#1a0a00'],
    accentColor: '#f0c040',
    width: 1.4,
    height: 1.1,
  },
  {
    id: 'mona-lisa',
    title: 'La Joconde',
    artist: 'Léonard de Vinci',
    year: '1503–1519',
    description: 'Le portrait le plus célèbre au monde, mystérieux et envoûtant, incarnant la Renaissance italienne à son apogée.',
    colors: ['#3a2a1a', '#5a4a2a', '#8a7a4a', '#c0a060', '#2a1a0a', '#6a5a3a'],
    accentColor: '#c0a060',
    width: 1.0,
    height: 1.5,
  },
  {
    id: 'girl-pearl',
    title: 'La Jeune Fille à la perle',
    artist: 'Johannes Vermeer',
    year: '1665',
    description: 'Une icône du Siècle d\'Or hollandais — regard captivant, lumière douce, perle d\'une blancheur éclatante sur fond sombre.',
    colors: ['#0a0a0a', '#2a1a0a', '#8a6a3a', '#c0a060', '#e8d8a0', '#6a4a2a'],
    accentColor: '#e8d8a0',
    width: 1.05,
    height: 1.25,
  },
  {
    id: 'persistence-memory',
    title: 'La Persistance de la mémoire',
    artist: 'Salvador Dalí',
    year: '1931',
    description: 'Horloges molles dans un paysage désertique — symbole surréaliste du temps qui se liquéfie, vision onirique absolue.',
    colors: ['#8a7a5a', '#c0b080', '#4a3a1a', '#2a4a6a', '#e0d0a0', '#6a5a3a'],
    accentColor: '#c0b080',
    width: 1.5,
    height: 1.0,
  },
  {
    id: 'water-lilies',
    title: 'Les Nymphéas',
    artist: 'Claude Monet',
    year: '1906',
    description: 'Reflets impressionnistes sur l\'eau paisible du jardin de Giverny — poésie de lumière, couleur et mouvement.',
    colors: ['#1a3a2a', '#2a6a4a', '#4a9a6a', '#8acaaa', '#c0e8d0', '#6a1a2a'],
    accentColor: '#8acaaa',
    width: 1.6,
    height: 1.1,
  },
  {
    id: 'scream',
    title: 'Le Cri',
    artist: 'Edvard Munch',
    year: '1893',
    description: 'Expression ultime de l\'angoisse existentielle, couleurs tourbillonnantes, figure fantomatique sur fond de ciel enflammé.',
    colors: ['#8a2a0a', '#c04a0a', '#e08a2a', '#f0c050', '#1a0a4a', '#4a0a0a'],
    accentColor: '#e08a2a',
    width: 1.0,
    height: 1.3,
  },
  {
    id: 'birth-venus',
    title: 'La Naissance de Vénus',
    artist: 'Sandro Botticelli',
    year: '1485',
    description: 'Déesse de l\'amour émergeant des flots sur sa coquille — beauté idéale de la Renaissance florentine en or et azur.',
    colors: ['#4a7aaa', '#8aaad0', '#c0d8e8', '#e8c8a0', '#c0a060', '#2a4a6a'],
    accentColor: '#e8c8a0',
    width: 1.7,
    height: 1.15,
  },
  {
    id: 'guernica',
    title: 'Guernica',
    artist: 'Pablo Picasso',
    year: '1937',
    description: 'Monument anti-guerre en monochrome, cri de douleur cubiste face au bombardement de la ville basque — force brute.',
    colors: ['#1a1a1a', '#3a3a3a', '#5a5a5a', '#8a8a8a', '#c0c0c0', '#0a0a0a'],
    accentColor: '#c0c0c0',
    width: 1.8,
    height: 1.0,
  },
]
