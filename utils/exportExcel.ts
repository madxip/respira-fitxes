/**
 * exportExcel.ts — Exportació de fitxes RESPIRA a Excel (SheetJS/xlsx)
 *
 * Estructura del fitxer generat:
 *  - Una fulla per cada secció de nivell 2 (INFORMACIÓN GENERAL, 1. …, 2. …, etc.)
 *  - Fulla "INFORMACIÓN GENERAL": dues columnes (Campo | Valor), sense entitat.
 *  - Resta de fulles: primera columna = "Entidad responsable" (valor de la fulla 1),
 *    de manera que sempre sabem qui ha omplert la fitxa sigui quina sigui la fulla.
 *  - Les taules de dades s'exporten com a blocs horitzontals amb capçalera.
 *  - Les columnes d'imatge s'ometen (les imatges no es poden incloure a Excel).
 *  - Els checklists exporten cada ítem com a fila amb ✓ / buit.
 */

import * as XLSX from 'xlsx';
import type { FitxaContent, Section } from '../content/types';
import type { ImageEntry } from './fitxaSerializer';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function lsGet(slug: string, suffix: string): string {
  return localStorage.getItem(`${slug}:${suffix}`) ?? '';
}

function rowCount(slug: string, tableId: string, fallback: number): number {
  const v = localStorage.getItem(`${slug}:table:${tableId}:rowCount`);
  if (v !== null) {
    const n = parseInt(v, 10);
    if (!isNaN(n) && n > 0) return n;
  }
  return fallback;
}

function getImageNames(slug: string, tableId: string, rowIdx: number): string {
  try {
    const raw = localStorage.getItem(`${slug}:images:${tableId}:${rowIdx}`);
    if (!raw) return '';
    const entries: ImageEntry[] = JSON.parse(raw);
    return entries.map(e => e.name).join(', ');
  } catch {
    return '';
  }
}

/** Nom de fulla Excel: màxim 31 caràcters, sense : / \ ? * [ ] */
function sheetName(raw: string): string {
  return raw.replace(/[:/\\?*[\]]/g, '').trim().substring(0, 31);
}

/** Amplada automàtica de columnes (màx. 80 caràcters) */
function colWidths(rows: string[][]): XLSX.ColInfo[] {
  const widths: number[] = [];
  for (const row of rows) {
    row.forEach((cell, i) => {
      widths[i] = Math.max(widths[i] ?? 10, String(cell ?? '').length + 2);
    });
  }
  return widths.map(w => ({ wch: Math.min(w, 80) }));
}

// ---------------------------------------------------------------------------
// Constructors de fulles
// ---------------------------------------------------------------------------

/**
 * Fulla "INFORMACIÓN GENERAL": dues columnes sense columna d'entitat,
 * ja que és la font de veritat de qui ha omplert la fitxa.
 */
function buildInfoSheet(sections: Section[], slug: string): string[][] {
  const rows: string[][] = [
    ['Campo / Champ / Campo', 'Valor / Valeur / Valor'],
  ];
  for (const s of sections) {
    if (s.kind === 'field') {
      rows.push([s.label, lsGet(slug, `field:${s.id}`)]);
    }
  }
  return rows;
}

/**
 * Fulles de seccions numerades: primera columna sempre = entitat.
 * Cada tipo de contingut genera un bloc separat per una fila buida.
 */
function buildSectionSheet(
  sections: Section[],
  slug: string,
  entitat: string,
): string[][] {
  const rows: string[][] = [];

  function sep() {
    if (rows.length > 0) rows.push([]);
  }

  for (const s of sections) {
    // ---- Camp de text / data ----
    if (s.kind === 'field') {
      sep();
      rows.push([
        'Entidad responsable / Entité responsable / Entidade responsável',
        'Campo / Champ / Campo',
        'Valor / Valeur / Valor',
      ]);
      rows.push([entitat, s.label, lsGet(slug, `field:${s.id}`)]);
    }

    // ---- Subtítol de nivell 3 ----
    if (s.kind === 'heading' && s.level === 3) {
      sep();
      const sub = s.title.secondary
        ? `${s.title.primary} / ${s.title.secondary}`
        : s.title.primary;
      rows.push([`── ${sub}`]);
    }

    // ---- Grup de taules ----
    if (s.kind === 'tableGroup') {
      for (const table of s.tables) {
        sep();

        // Títol de la taula (fila de títol, sense dades)
        if (table.title) {
          const t = table.title.secondary
            ? `${table.title.primary} / ${table.title.secondary}`
            : table.title.primary;
          rows.push([t]);
        }

        // Columnes visibles + columna d'imatges si existeix
        const visibleCols = table.columns.filter(c => !c.imageUpload);
        const hasImages = table.columns.some(c => c.imageUpload);

        // Fila de capçalera
        const headerRow = [
          'Entidad responsable / Entité responsable / Entidade responsável',
          ...visibleCols.map(c =>
            c.header.secondary
              ? `${c.header.primary} / ${c.header.secondary}`
              : c.header.primary,
          ),
        ];
        if (hasImages) headerRow.push('Imágenes / Images / Imagens');
        rows.push(headerRow);

        // Files de dades
        const nRows = rowCount(slug, table.id, table.initialRows);
        for (let r = 0; r < nRows; r++) {
          const dataRow = [
            entitat,
            ...visibleCols.map(c =>
              lsGet(slug, `table:${table.id}:row${r}:${c.key}`),
            ),
          ];
          if (hasImages) dataRow.push(getImageNames(slug, table.id, r));
          rows.push(dataRow);
        }
      }
    }

    // ---- Checklist ----
    if (s.kind === 'checklist') {
      sep();
      rows.push([
        'Entidad responsable / Entité responsable / Entidade responsável',
        'Elemento / Élément / Elemento',
        'Seleccionado / Sélectionné / Selecionado',
      ]);
      s.items.forEach((item, i) => {
        const checked = lsGet(slug, `checklist:${s.id}:${i}`) === 'true';
        rows.push([entitat, item, checked ? '✓' : '']);
      });
      // Camp d'observacions del checklist
      if (s.observationsLabel) {
        const obs = lsGet(slug, `checklist:${s.id}:observations`);
        rows.push([entitat, s.observationsLabel, obs]);
      }
    }
  }

  return rows;
}

// ---------------------------------------------------------------------------
// Funció principal d'exportació
// ---------------------------------------------------------------------------

/**
 * Exporta la fitxa activa a un fitxer `.xlsx` i inicia la descàrrega.
 * Llegeix totes les dades des de `localStorage`.
 */
export function exportToExcel(content: FitxaContent): void {
  const { slug, sections } = content;

  // ── Agrupa seccions per encapçalaments de nivell 2 ──────────────────────
  type Group = { title: string; sections: Section[]; isInfo: boolean };
  const groups: Group[] = [];
  let cur: Group | null = null;

  for (const section of sections) {
    if (section.kind === 'heading' && section.level === 2) {
      if (cur) groups.push(cur);
      cur = { title: section.title.primary, sections: [], isInfo: false };
    } else {
      cur?.sections.push(section);
    }
  }
  if (cur) groups.push(cur);

  // El primer grup sempre és INFORMACIÓN GENERAL
  if (groups.length > 0) groups[0].isInfo = true;

  // ── Cerca el valor "Entidad responsable" (o equivalent) ─────────────────
  let entitat = '';
  for (const s of sections) {
    if (
      s.kind === 'field' &&
      (s.id === 'entitat-responsable' || s.id === 'responsable')
    ) {
      entitat = lsGet(slug, `field:${s.id}`);
      break;
    }
  }

  // ── Crea el llibre Excel ─────────────────────────────────────────────────
  const wb = XLSX.utils.book_new();

  for (const group of groups) {
    const rows = group.isInfo
      ? buildInfoSheet(group.sections, slug)
      : buildSectionSheet(group.sections, slug, entitat);

    const ws = XLSX.utils.aoa_to_sheet(rows);
    ws['!cols'] = colWidths(rows);

    XLSX.utils.book_append_sheet(wb, ws, sheetName(group.title));
  }

  // ── Descàrrega ───────────────────────────────────────────────────────────
  const filename = `${slug}-${new Date().toISOString().slice(0, 10)}.xlsx`;
  XLSX.writeFile(wb, filename);
}
