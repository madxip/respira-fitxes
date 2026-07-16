import type { FitxaContent } from './types';
import { fitxa1 } from './fitxes/fitxa-1';
import { fitxa2Nodes } from './fitxes/fitxa-2';
import { fitxa3 } from './fitxes/fitxa-3';
import { fitxa4 } from './fitxes/fitxa-4';

// Registre de totes les fitxes disponibles. Per afegir-ne una de nova:
// 1. Crear content/fitxes/fitxa-N.ts important el tipus FitxaContent
// 2. Afegir-la aquí — no cal tocar cap component.
export const fitxes: Record<string, FitxaContent> = {
  [fitxa1.slug]: fitxa1,
  // 6 instàncies de la Fitxa 2, una per cada node possible
  ...Object.fromEntries(fitxa2Nodes.map((f) => [f.slug, f])),
  [fitxa3.slug]: fitxa3,
  [fitxa4.slug]: fitxa4,
};

export function getFitxa(slug: string): FitxaContent | undefined {
  return fitxes[slug];
}

export function getAllSlugs(): string[] {
  return Object.keys(fitxes);
}
