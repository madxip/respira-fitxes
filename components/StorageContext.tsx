'use client';

import { createContext, useContext } from 'react';

/**
 * Propaga el slug de la fitxa activa a tots els components fills,
 * perquè cada camp pugui construir la seva clau de localStorage.
 * Exemple de clau: "fitxa-1:field:territori-estudi"
 */
export const StorageContext = createContext<string>('');

export function useStorageKey(suffix: string): string {
  const slug = useContext(StorageContext);
  if (!slug) return '';
  return `${slug}:${suffix}`;
}

/** Retorna el slug de la fitxa activa (sense cap sufix). */
export function useSlug(): string {
  return useContext(StorageContext);
}
