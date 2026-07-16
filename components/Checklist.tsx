'use client';

import { useEffect, useRef } from 'react';
import EditableField from './EditableField';
import { useStorageKey } from './StorageContext';

interface ChecklistProps {
  id: string;
  items: string[];
  columns?: 1 | 2;
  observationsLabel?: string;
}

/**
 * Checklist amb checkboxes. Cada checkbox desa el seu estat a localStorage
 * en canviar i el restaura en muntar.
 */
export default function Checklist({ id, items, columns = 1, observationsLabel }: ChecklistProps) {
  const baseKey = useStorageKey(`checklist:${id}`);
  const checkboxRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!baseKey) return;
    // Restaura l'estat de cada checkbox des de localStorage
    checkboxRefs.current.forEach((el, i) => {
      if (!el) return;
      const saved = localStorage.getItem(`${baseKey}:${i}`);
      if (saved === 'true') el.checked = true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleChange(index: number, checked: boolean) {
    if (baseKey) {
      localStorage.setItem(`${baseKey}:${index}`, String(checked));
    }
  }

  return (
    <div data-checklist={id}>
      <ul className="checklist" style={{ columns }}>
        {items.map((item, i) => (
          <li key={i}>
            <input
              type="checkbox"
              ref={(el) => { checkboxRefs.current[i] = el; }}
              onChange={(e) => handleChange(i, e.target.checked)}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {observationsLabel && (
        <>
          <label className="field-label">{observationsLabel}</label>
          <EditableField
            variant="block"
            storageKeySuffix={`checklist:${id}:observations`}
          />
        </>
      )}
    </div>
  );
}
