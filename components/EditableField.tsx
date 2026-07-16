'use client';

import { useEffect, useRef } from 'react';
import { useStorageKey } from './StorageContext';

interface EditableFieldProps {
  variant?: 'line' | 'block';
  placeholder?: string;
  initialValue?: string;
  className?: string;
  /** Sufix de clau per a localStorage, p.ex. "field:territori-estudi" */
  storageKeySuffix?: string;
}

/**
 * Camp de text lliure, editable directament sobre el document.
 *
 * PERSISTÈNCIA:
 * Si rep un `storageKeySuffix` (i hi ha un slug actiu via StorageContext),
 * el contingut es desa a localStorage en cada `blur` i es restaura en muntar.
 * La clau final és "<slug>:<storageKeySuffix>".
 *
 * IMPORTANT — bug clàssic de contentEditable + React:
 * Aquest component és DELIBERADAMENT NO CONTROLAT: el contingut inicial
 * es fixa un únic cop (via ref + useEffect) i el navegador gestiona el DOM
 * directament. No hi ha cap re-render posterior que toqui aquest node.
 */
export default function EditableField({
  variant = 'line',
  placeholder = 'Escriba aquí / Écrivez ici / Escreva aqui',
  initialValue = '',
  className = '',
  storageKeySuffix,
}: EditableFieldProps) {
  const ref = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const storageKey = useStorageKey(storageKeySuffix ?? '');

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    if (!ref.current) return;

    // Restaura des de localStorage si hi ha dades desades
    if (storageKey) {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null) {
        ref.current.innerText = saved;
        return;
      }
    }

    // Fallback al valor inicial del contingut
    if (initialValue) {
      ref.current.innerText = initialValue;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleBlur() {
    if (storageKey && ref.current) {
      localStorage.setItem(storageKey, ref.current.innerText);
    }
  }

  return (
    <div
      ref={ref}
      className={`fillable ${variant} ${className}`.trim()}
      contentEditable
      suppressContentEditableWarning
      data-placeholder={placeholder}
      onBlur={handleBlur}
    />
  );
}
