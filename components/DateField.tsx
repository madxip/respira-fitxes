'use client';

import { useEffect, useRef } from 'react';
import { useStorageKey } from './StorageContext';

interface DateFieldProps {
  storageKeySuffix?: string;
}

/**
 * Camp de data: renderitza un <input type="date"> amb el selector de calendari
 * del navegador. Desa i restaura el valor des de localStorage.
 */
export default function DateField({ storageKeySuffix }: DateFieldProps) {
  const ref = useRef<HTMLInputElement>(null);
  const storageKey = useStorageKey(storageKeySuffix ?? '');

  useEffect(() => {
    if (storageKey && ref.current) {
      const saved = localStorage.getItem(storageKey);
      if (saved) ref.current.value = saved;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (storageKey) {
      localStorage.setItem(storageKey, e.target.value);
    }
  }

  return (
    <input
      ref={ref}
      type="date"
      className="date-input"
      onChange={handleChange}
    />
  );
}
