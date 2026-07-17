'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useStorageKey, useSlug } from './StorageContext';
import { fileStorage } from '../utils/fileSystemStorage';
import type { ImageEntry } from '../utils/fitxaSerializer';

const MAX_BYTES = 3 * 1024 * 1024; // 3 MB

interface ImageItem {
  url: string;     // object URL per a la previsualització
  entry: ImageEntry; // filename + name per persistir
}

interface ImageCellProps {
  tableId: string;
  rowIdx: number;
}

/**
 * Cel·la d'adjunció d'imatges per a les taules de dades.
 *
 * PERSISTÈNCIA:
 * - Si hi ha carpeta seleccionada (fileStorage): les imatges es guarden com a
 *   fitxers reals a `{slug}-imatges/` i els noms es desen a localStorage.
 * - Si NO hi ha carpeta: les imatges viuen en memòria (es perden en recarregar)
 *   i apareix un avís groc.
 *
 * En imprimir, les miniatures sempre es mostren (src = object URL).
 */
export default function ImageCell({ tableId, rowIdx }: ImageCellProps) {
  const lsKey = useStorageKey(`images:${tableId}:${rowIdx}`);
  const slug = useSlug();

  const [images, setImages] = useState<ImageItem[]>([]);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const loadedRef = useRef(false);

  // ── Càrrega inicial des de localStorage + fitxers ────────────────────────

  useEffect(() => {
    if (loadedRef.current || !lsKey) return;
    loadedRef.current = true;

    async function load() {
      const raw = localStorage.getItem(lsKey);
      if (!raw) return;
      let entries: ImageEntry[];
      try { entries = JSON.parse(raw); } catch { return; }

      const items: ImageItem[] = [];
      for (const entry of entries) {
        if (entry.filename && fileStorage.hasFolder) {
          const blob = await fileStorage.readImage(slug, entry.filename);
          if (blob) {
            items.push({ url: URL.createObjectURL(blob), entry });
            continue;
          }
        }
        // Si no hi ha fitxer (sense carpeta o no trobat), skip la miniatura
      }
      if (items.length > 0) setImages(items);
    }

    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lsKey]);

  // ── Guardar llista de fitxers a localStorage ─────────────────────────────

  function persistEntries(items: ImageItem[]) {
    if (!lsKey) return;
    const entries = items.map((i) => i.entry);
    localStorage.setItem(lsKey, JSON.stringify(entries));
  }

  // ── Gestió de fitxers nous ────────────────────────────────────────────────

  const handleFiles = useCallback(async (files: FileList | null) => {
    if (!files) return;
    setError('');
    const toAdd: ImageItem[] = [];
    let currentIdx = images.length;

    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue;
      if (file.size > MAX_BYTES) {
        setError(
          `"${file.name}": máximo 3 MB por imagen / maximum 3 MB par image / máximo 3 MB por imagem`
        );
        continue;
      }

      let filename = '';

      if (fileStorage.hasFolder) {
        try {
          const key = `${tableId}-row${rowIdx}`;
          filename = await fileStorage.saveImage(slug, file, key, currentIdx);
        } catch (e) {
          setError(String(e));
          continue;
        }
      }
      // Si no hi ha carpeta, filename queda buit (sense persistència de fitxer)

      const entry: ImageEntry = { filename, name: file.name };
      toAdd.push({ url: URL.createObjectURL(file), entry });
      currentIdx++;
    }

    if (toAdd.length > 0) {
      setImages((prev) => {
        const next = [...prev, ...toAdd];
        persistEntries(next);
        return next;
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length, tableId, rowIdx, slug, lsKey]);

  // ── Eliminar imatge ───────────────────────────────────────────────────────

  async function removeImage(index: number) {
    const item = images[index];
    URL.revokeObjectURL(item.url);

    if (item.entry.filename && fileStorage.hasFolder) {
      await fileStorage.deleteImage(slug, item.entry.filename);
    }

    setImages((prev) => {
      const next = prev.filter((_, i) => i !== index);
      persistEntries(next);
      return next;
    });
  }

  const noFolder = !fileStorage.hasFolder;

  return (
    <div className="image-cell">
      {/* Avís sense carpeta */}
      {noFolder && images.length === 0 && (
        <span className="image-no-folder-hint no-print">⚠ carpeta</span>
      )}

      {/* Botó d'adjuntar */}
      <label
        className="image-upload-btn no-print"
        title="Adjuntar imagen / Joindre image / Anexar imagem"
      >
        📎
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={(e) => handleFiles(e.target.files)}
          onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
        />
      </label>

      {/* Missatge d'error de mida */}
      {error && <div className="image-error no-print">{error}</div>}

      {/* Miniatures */}
      {images.length > 0 && (
        <div className="image-thumbs">
          {images.map((img, i) => (
            <div key={i} className="image-thumb">
              <img src={img.url} alt={img.entry.name} />
              <button
                type="button"
                className="image-remove no-print"
                onClick={() => removeImage(i)}
                title="Eliminar / Supprimer / Remover"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
