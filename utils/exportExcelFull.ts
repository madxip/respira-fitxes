/**
 * exportExcelFull.ts — Exportació a Excel amb imatges incrustades (ExcelJS).
 *
 * Genera un fitxer .xlsx amb:
 *  - Una fulla per cada secció de nivell 2
 *  - Primera columna = Entitat responsable (totes les fulles excepte Info General)
 *  - Imatges incrustades com a miniatures (44×44pt) a les cel·les corresponents
 *  - Si hi ha carpeta seleccionada, desa el fitxer directament a la carpeta
 *  - Si no hi ha carpeta, descarrega via el navegador
 *
 * ExcelJS es carrega de forma lazy (dynamic import) per reduir el bundle inicial.
 */

import type { FitxaContent, Section } from '../content/types';
import { fileStorage } from './fileSystemStorage';
import type { ImageEntry } from './fitxaSerializer';

// ── Helpers locals ────────────────────────────────────────────────────────────

function lsGet(slug: string, suffix: string): string {
  return localStorage.getItem(`${slug}:${suffix}`) ?? '';
}

function rowCount(slug: string, tableId: string, fallback: number): number {
  const v = localStorage.getItem(`${slug}:table:${tableId}:rowCount`);
  const n = v !== null ? parseInt(v, 10) : NaN;
  return isNaN(n) || n <= 0 ? fallback : n;
}

function getImages(slug: string, tableId: string, rowIdx: number): ImageEntry[] {
  try {
    const raw = localStorage.getItem(`${slug}:images:${tableId}:${rowIdx}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function sanitizeSheet(name: string): string {
  return name.replace(/[:/\\?*[\]]/g, '').trim().substring(0, 31);
}

function colWidths(rows: (string | number)[][]): { wch: number }[] {
  const widths: number[] = [];
  for (const row of rows) {
    row.forEach((cell, i) => {
      widths[i] = Math.max(widths[i] ?? 10, String(cell ?? '').length + 2);
    });
  }
  return widths.map((w) => ({ wch: Math.min(w, 80) }));
}

// ── Construcció de fulles ─────────────────────────────────────────────────────

type SheetRow = string[];

function buildInfoSheet(sections: Section[], slug: string): SheetRow[] {
  const rows: SheetRow[] = [['Campo / Champ / Campo', 'Valor / Valeur / Valor']];
  for (const s of sections) {
    if (s.kind === 'field') {
      rows.push([s.label, lsGet(slug, `field:${s.id}`)]);
    }
  }
  return rows;
}

function buildSectionSheet(sections: Section[], slug: string, entitat: string): SheetRow[] {
  const rows: SheetRow[] = [];
  const sep = () => { if (rows.length > 0) rows.push([]); };

  for (const s of sections) {
    if (s.kind === 'field') {
      sep();
      rows.push(['Entidad responsable / Entité responsable / Entidade responsável', 'Campo / Champ / Campo', 'Valor / Valeur / Valor']);
      rows.push([entitat, s.label, lsGet(slug, `field:${s.id}`)]);
    }
    if (s.kind === 'heading' && s.level === 3) {
      sep();
      rows.push([`── ${s.title.primary}${s.title.secondary ? ' / ' + s.title.secondary : ''}`]);
    }
    if (s.kind === 'tableGroup') {
      for (const table of s.tables) {
        sep();
        if (table.title) {
          rows.push([`${table.title.primary}${table.title.secondary ? ' / ' + table.title.secondary : ''}`]);
        }
        const visibleCols = table.columns.filter((c) => !c.imageUpload);
        const hasImages = table.columns.some((c) => c.imageUpload);
        const headerRow: string[] = [
          'Entidad responsable / Entité responsable / Entidade responsável',
          ...visibleCols.map((c) => c.header.secondary ? `${c.header.primary} / ${c.header.secondary}` : c.header.primary),
        ];
        if (hasImages) headerRow.push('Imágenes / Images / Imagens');
        rows.push(headerRow);

        const nRows = rowCount(slug, table.id, table.initialRows);
        for (let r = 0; r < nRows; r++) {
          const dataRow: string[] = [
            entitat,
            ...visibleCols.map((c) => lsGet(slug, `table:${table.id}:row${r}:${c.key}`)),
          ];
          if (hasImages) {
            const imgs = getImages(slug, table.id, r);
            dataRow.push(imgs.map((img) => img.name).join(', '));
          }
          rows.push(dataRow);
        }
      }
    }
    if (s.kind === 'checklist') {
      sep();
      rows.push(['Entidad responsable / Entité responsable / Entidade responsável', 'Elemento / Élément / Elemento', 'Seleccionado / Sélectionné / Selecionado']);
      s.items.forEach((item, i) => {
        const checked = lsGet(slug, `checklist:${s.id}:${i}`) === 'true';
        rows.push([entitat, item, checked ? '✓' : '']);
      });
    }
  }
  return rows;
}

// ── Exportació principal ──────────────────────────────────────────────────────

export async function exportToExcel(content: FitxaContent): Promise<void> {
  // Import lazy per reduir el bundle inicial
  const ExcelJS = (await import('exceljs')).default;

  const { slug, sections } = content;

  // Cerca entitat responsable
  let entitat = '';
  for (const s of sections) {
    if (s.kind === 'field' && (s.id === 'entitat-responsable' || s.id === 'responsable')) {
      entitat = lsGet(slug, `field:${s.id}`);
      break;
    }
  }

  // Agrupa seccions per encapçalaments de nivell 2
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
  if (groups.length > 0) groups[0].isInfo = true;

  // ── Crea el workbook ExcelJS ──
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'RESPIRA — ICRPC';
  workbook.created = new Date();

  for (const group of groups) {
    const rows: SheetRow[] = group.isInfo
      ? buildInfoSheet(group.sections, slug)
      : buildSectionSheet(group.sections, slug, entitat);

    const ws = workbook.addWorksheet(sanitizeSheet(group.title));

    // Afegeix files de text
    rows.forEach((row) => ws.addRow(row));

    // Estil de capçalera (primera fila)
    const headerRow = ws.getRow(1);
    headerRow.font = { bold: true, color: { argb: 'FF002266' } };
    headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE8EAF5' } };

    // Amplades de columna
    const cws = colWidths(rows);
    cws.forEach((cw, i) => {
      ws.getColumn(i + 1).width = cw.wch;
    });

    // ── Imatges incrustades ──
    if (!group.isInfo) {
      let excelRowIdx = 0; // 0-indexed, per coordenades d'imatge

      for (const s of group.sections) {
        if (s.kind !== 'tableGroup') { excelRowIdx += 2; continue; } // aprox. per camps/separadors

        for (const table of s.tables) {
          const hasTitleRow = !!table.title;
          const headerOffset = hasTitleRow ? 2 : 1; // title row + header row
          const nRows = rowCount(slug, table.id, table.initialRows);

          // Índex de la columna d'imatges al worksheet (col 0 = Entitat, col 1+ = columnes de la taula)
          const imgColPosition = table.columns.findIndex((c) => c.imageUpload);
          if (imgColPosition === -1) {
            excelRowIdx += headerOffset + nRows + 1;
            continue;
          }
          const excelImgCol = imgColPosition + 1; // +1 per la columna "Entitat"

          // Per a cada fila de dades, afegeix imatge si existeix
          for (let r = 0; r < nRows; r++) {
            const imgs = getImages(slug, table.id, r);
            if (imgs.length === 0) continue;

            // Usa la primera imatge per incrustació (les altres es mencionen al text)
            const img = imgs[0];
            if (!img.filename || !fileStorage.hasFolder) continue;

            try {
              const blob = await fileStorage.readImage(slug, img.filename);
              if (!blob) continue;

              const arrayBuf = await blob.arrayBuffer();
              const ext = img.filename.split('.').pop()?.toLowerCase() ?? 'jpeg';
              const validExt = (['jpeg', 'jpg', 'png', 'gif'].includes(ext) ? (ext === 'jpg' ? 'jpeg' : ext) : 'jpeg') as 'jpeg' | 'png' | 'gif';

              const imageId = workbook.addImage({
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                buffer: new Uint8Array(arrayBuf) as any,
                extension: validExt,
              });

              const dataRowStart = excelRowIdx + headerOffset + r;
              ws.addImage(imageId, {
                tl: { col: excelImgCol, row: dataRowStart } as never,
                br: { col: excelImgCol + 1, row: dataRowStart + 1 } as never,
                editAs: 'oneCell',
              });

              // Alçada de la fila per veure la miniatura
              ws.getRow(dataRowStart + 1).height = 55;
            } catch {
              // ignora errors de lectura d'imatge
            }
          }

          excelRowIdx += headerOffset + nRows + 1;
        }
      }
    }
  }

  // ── Desa o descarrega ──
  const filename = `${slug}-${new Date().toISOString().slice(0, 10)}.xlsx`;

  const buffer = await workbook.xlsx.writeBuffer();

  if (fileStorage.hasFolder) {
    // Desa directament a la carpeta seleccionada
    try {
      await fileStorage.saveBinary(filename, buffer as ArrayBuffer);
      return;
    } catch { /* fallback a descàrrega */ }
  }

  // Descàrrega via navegador
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
