import ambiental from '../assets/ambiental.webp';
import conformidade from '../assets/conformidade.webp';
import araucarias from '../assets/araucarias.webp';
import estrategia from '../assets/estrategia.webp';
import hero from '../assets/consultoria.webp';
import qualidade from '../assets/qualidade.webp';
import treinamentos from '../assets/treinamentos.webp';
import viaria from '../assets/viaria.webp';

export const photos = { ambiental, conformidade, araucarias, estrategia, hero, qualidade, treinamentos, viaria };
export type Photo = keyof typeof photos;

const standards: Record<string, Photo> = {
  'ISO 9001': 'estrategia',
  'ISO 10002': 'hero',
  'ISO 14001': 'ambiental',
  'ISO 22301': 'treinamentos',
  'ISO 37001': 'conformidade',
  'ISO 39001': 'viaria',
  'ISO 41001': 'araucarias',
  'ISO 45001': 'qualidade',
  'IATF 16949': 'qualidade',
};

export const standardPhoto = (code: string): Photo => standards[code] ?? 'estrategia';
