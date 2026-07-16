'use client';

import { useState, useCallback, useRef } from 'react';

const MAX_BYTES = 3 * 1024 * 1024; // 3 MB

interface ImageItem {
  url: string;
  name: string;
}

/**
 * Cel·la d'adjunció d'imatges per a les taules de dades.
 * - Màxim 3 MB per imatge (mostra missatge trilingüe si es supera).
 * - Les imatges es guarden en memòria (object URLs); no persisteixen
 *   en recarregar la pàgina. En imprimir, es mostren les miniatures.
 */
export default function ImageCell() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    setError('');
    const toAdd: ImageItem[] = [];
    let hasError = false;

    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue;
      if (file.size > MAX_BYTES) {
        setError(
          `"${file.name}": máximo 3 MB por imagen / maximum 3 MB par image / máximo 3 MB por imagem`
        );
        hasError = true;
        continue;
      }
      toAdd.push({ url: URL.createObjectURL(file), name: file.name });
    }

    if (toAdd.length > 0) setImages((prev) => [...prev, ...toAdd]);
    if (!hasError) setError('');
  }, []);

  function removeImage(index: number) {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].url);
      return prev.filter((_, i) => i !== index);
    });
  }

  return (
    <div className="image-cell">
      {/* Botó d'adjuntar — ocult en impressió */}
      <label className="image-upload-btn no-print" title="Adjuntar imagen / Joindre image / Anexar imagem">
        📎
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={(e) => handleFiles(e.target.files)}
          // Reset l'input perquè es pugui tornar a seleccionar el mateix fitxer
          onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
        />
      </label>

      {/* Missatge d'error de mida */}
      {error && (
        <div className="image-error no-print">{error}</div>
      )}

      {/* Miniatures */}
      {images.length > 0 && (
        <div className="image-thumbs">
          {images.map((img, i) => (
            <div key={i} className="image-thumb">
              <img src={img.url} alt={img.name} />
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
