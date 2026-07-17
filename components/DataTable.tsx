'use client';

import { useState, useEffect } from 'react';
import EditableField from './EditableField';
import ImageCell from './ImageCell';
import { useStorageKey } from './StorageContext';
import type { TableColumn } from '../content/types';

interface DataTableProps {
  id: string;
  columns: TableColumn[];
  initialRows: number;
}

let rowIdCounter = 0;
function nextRowId(prefix: string) {
  rowIdCounter += 1;
  return `${prefix}-row-${rowIdCounter}`;
}

/**
 * Taula de dades amb files afegibles/eliminables.
 *
 * PERSISTÈNCIA:
 * - El nombre de files es desa a localStorage quan canvia.
 * - El contingut de cada cel·la de text es desa via EditableField (onBlur).
 * - Les imatges NO es persisteixen (viuen en memòria via object URLs).
 *
 * Quan una columna té `imageUpload: true`, la cel·la renderitza <ImageCell>
 * en lloc de <EditableField>.
 */
export default function DataTable({ id, columns, initialRows }: DataTableProps) {
  const rowCountKey = useStorageKey(`table:${id}:rowCount`);

  const [rowIds, setRowIds] = useState<string[]>(() => {
    if (rowCountKey && typeof window !== 'undefined') {
      const saved = localStorage.getItem(rowCountKey);
      if (saved !== null) {
        const count = parseInt(saved, 10);
        if (!isNaN(count) && count > 0) {
          return Array.from({ length: count }, () => nextRowId(id));
        }
      }
    }
    return Array.from({ length: initialRows }, () => nextRowId(id));
  });

  useEffect(() => {
    if (rowCountKey) {
      localStorage.setItem(rowCountKey, String(rowIds.length));
    }
  }, [rowIds.length, rowCountKey]);

  function addRow() {
    setRowIds((prev) => [...prev, nextRowId(id)]);
  }

  function removeRow() {
    setRowIds((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }

  return (
    <div data-block={id}>
      <table className="data" data-table>
        <colgroup>
          {columns.map((col) => (
            <col
              key={col.key}
              style={col.widthPct ? { width: `${col.widthPct}%` } : undefined}
            />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>
                {col.header.primary}
                {col.header.secondary && <span>{col.header.secondary}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rowIds.map((rowId, rowIndex) => (
            <tr key={rowId}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.imageUpload ? (
                    <ImageCell tableId={id} rowIdx={rowIndex} />
                  ) : (
                    <EditableField
                      storageKeySuffix={`table:${id}:row${rowIndex}:${col.key}`}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="row-controls no-print">
        <button type="button" onClick={addRow}>
          + Añadir fila / Ajouter ligne / Adicionar linha
        </button>
        <button type="button" onClick={removeRow}>
          − Quitar fila / Retirer ligne / Remover linha
        </button>
      </div>
    </div>
  );
}
