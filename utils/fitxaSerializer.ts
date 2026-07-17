/**
 * fitxaSerializer.ts — Serialitza/deserialitza totes les dades d'una fitxa
 * entre localStorage (format clau:valor dispersat) i un objecte JSON compacte.
 *
 * Format del JSON guardat al disc:
 * {
 *   slug, version, savedAt,
 *   fields:     { "territori-estudi": "Pirineus", ... },
 *   tables:     { "patrimoni-natural": { rowCount: 3, rows: [{recurs:"Riu",...},...], images: [[{filename,name},...]] } },
 *   checklists: { "verificacio-interpretativa": [true, false, ...] }
 * }
 */

// ── Tipus ────────────────────────────────────────────────────────────────────

export interface ImageEntry {
  filename: string; // nom del fitxer dins la carpeta {slug}-imatges/
  name: string;     // nom original de l'arxiu pujat
}

export interface TableSavedData {
  rowCount: number;
  rows: Record<string, string>[]; // index = fila; value = { colKey: value }
  images: (ImageEntry[])[]; // index = fila; value = llista d'imatges
}

export interface FitxaSavedData {
  slug: string;
  version: 1;
  savedAt: string;
  fields: Record<string, string>;
  tables: Record<string, TableSavedData>;
  checklists: Record<string, boolean[]>;
}

// ── Serialitzar: localStorage → JSON ─────────────────────────────────────────

export function serializeFromLocalStorage(slug: string): FitxaSavedData {
  const data: FitxaSavedData = {
    slug,
    version: 1,
    savedAt: new Date().toISOString(),
    fields: {},
    tables: {},
    checklists: {},
  };

  const prefix = `${slug}:`;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(prefix)) continue;
    const rest = key.slice(prefix.length); // clau sense prefix
    const value = localStorage.getItem(key) ?? '';

    // ── camps de text / data / select ──
    if (rest.startsWith('field:')) {
      data.fields[rest.slice(6)] = value;
      continue;
    }

    // ── taules: table:{tableId}:rowCount  o  table:{tableId}:row{n}:{col} ──
    if (rest.startsWith('table:')) {
      const sub = rest.slice(6);
      const firstColon = sub.indexOf(':');
      if (firstColon === -1) continue;
      const tableId = sub.slice(0, firstColon);
      const part = sub.slice(firstColon + 1);

      if (!data.tables[tableId]) {
        data.tables[tableId] = { rowCount: 0, rows: [], images: [] };
      }

      if (part === 'rowCount') {
        data.tables[tableId].rowCount = parseInt(value) || 0;
      } else {
        const m = part.match(/^row(\d+):(.+)$/);
        if (m) {
          const rowIdx = parseInt(m[1]);
          const colKey = m[2];
          if (!data.tables[tableId].rows[rowIdx]) {
            data.tables[tableId].rows[rowIdx] = {};
          }
          data.tables[tableId].rows[rowIdx][colKey] = value;
        }
      }
      continue;
    }

    // ── imatges: images:{tableId}:{rowIdx} ──
    if (rest.startsWith('images:')) {
      const sub = rest.slice(7);
      const lastColon = sub.lastIndexOf(':');
      if (lastColon === -1) continue;
      const tableId = sub.slice(0, lastColon);
      const rowIdx = parseInt(sub.slice(lastColon + 1));
      if (isNaN(rowIdx)) continue;

      if (!data.tables[tableId]) {
        data.tables[tableId] = { rowCount: 0, rows: [], images: [] };
      }
      try {
        data.tables[tableId].images[rowIdx] = JSON.parse(value);
      } catch { /* ignora JSON invàlid */ }
      continue;
    }

    // ── checklists: checklist:{id}:{itemIdx} ──
    if (rest.startsWith('checklist:')) {
      const sub = rest.slice(10);
      const lastColon = sub.lastIndexOf(':');
      if (lastColon === -1) continue;
      const checklistId = sub.slice(0, lastColon);
      const itemIdx = parseInt(sub.slice(lastColon + 1));
      if (isNaN(itemIdx)) continue;
      if (!data.checklists[checklistId]) data.checklists[checklistId] = [];
      data.checklists[checklistId][itemIdx] = value === 'true';
    }
  }

  return data;
}

// ── Deserialitzar: JSON → localStorage ───────────────────────────────────────

export function deserializeToLocalStorage(slug: string, data: FitxaSavedData): void {
  const prefix = `${slug}:`;

  // Esborra les claus existents per a aquest slug
  const toDelete: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(prefix)) toDelete.push(k);
  }
  toDelete.forEach((k) => localStorage.removeItem(k));

  // Restaura camps
  for (const [id, value] of Object.entries(data.fields)) {
    localStorage.setItem(`${prefix}field:${id}`, value);
  }

  // Restaura taules
  for (const [tableId, tableData] of Object.entries(data.tables)) {
    if (tableData.rowCount) {
      localStorage.setItem(`${prefix}table:${tableId}:rowCount`, String(tableData.rowCount));
    }
    tableData.rows.forEach((row, rowIdx) => {
      for (const [colKey, value] of Object.entries(row)) {
        localStorage.setItem(`${prefix}table:${tableId}:row${rowIdx}:${colKey}`, value);
      }
    });
    tableData.images.forEach((imgs, rowIdx) => {
      if (imgs?.length) {
        localStorage.setItem(
          `${prefix}images:${tableId}:${rowIdx}`,
          JSON.stringify(imgs)
        );
      }
    });
  }

  // Restaura checklists
  for (const [id, items] of Object.entries(data.checklists)) {
    items.forEach((checked, idx) => {
      localStorage.setItem(`${prefix}checklist:${id}:${idx}`, checked ? 'true' : 'false');
    });
  }
}

// ── Hash per detectar canvis (auto-save) ─────────────────────────────────────

export function hashFitxaLocalStorage(slug: string): string {
  const prefix = `${slug}:`;
  const pairs: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(prefix)) pairs.push(`${k}=${localStorage.getItem(k)}`);
  }
  return pairs.sort().join('|');
}
