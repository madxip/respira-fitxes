'use client';

import { useEffect, useRef } from 'react';
import { useStorageKey } from './StorageContext';

interface SelectFieldProps {
  options: string[];
  storageKeySuffix?: string;
}

/**
 * Camp desplegable (<select>) amb opcions predefinides.
 * Desa i restaura el valor seleccionat des de localStorage.
 */
export default function SelectField({ options, storageKeySuffix }: SelectFieldProps) {
  const ref = useRef<HTMLSelectElement>(null);
  const storageKey = useStorageKey(storageKeySuffix ?? '');

  useEffect(() => {
    if (storageKey && ref.current) {
      const saved = localStorage.getItem(storageKey);
      if (saved) ref.current.value = saved;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    if (storageKey) {
      localStorage.setItem(storageKey, e.target.value);
    }
  }

  return (
    <select
      ref={ref}
      className="select-input"
      onChange={handleChange}
      defaultValue=""
    >
      <option value="" disabled>
        Selecciona / Sélectionnez / Selecione…
      </option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}
