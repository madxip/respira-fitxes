// Server Component — no porta 'use client'.
// Responsabilitats:
//   1. Declarar generateStaticParams → diu a Next.js quines URLs pre-renderitzar.
//   2. Resoldre el contingut de la fitxa a partir del slug de la URL.
//   3. Delegar el rendering interactiu a FitxaPageClient (client component).

import { notFound } from 'next/navigation';
import { getAllSlugs, getFitxa } from '../../../content/registry';
import FitxaPageClient from './FitxaPageClient';

/**
 * Genera la llista de totes les pàgines que Next.js ha de pre-renderitzar
 * en temps de compilació (necessari per a `output: 'export'`).
 */
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default function FitxaPage({ params }: { params: { slug: string } }) {
  const content = getFitxa(params.slug);
  if (!content) notFound();
  return <FitxaPageClient content={content} />;
}
