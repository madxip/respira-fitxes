/**
 * fileSystemStorage.ts — Accés al disc dur de l'usuari via File System Access API.
 *
 * Singleton accessible des de qualsevol component.
 * Suporta carpetes locals i de xarxa (unitats muntades, p.ex. Z:\RESPIRA).
 * Requereix Chrome o Edge (no Firefox/Safari).
 *
 * Persistència del handle entre sessions: IndexedDB via idb-keyval.
 */

import { get, set } from 'idb-keyval';

const IDB_KEY = 'respira-fs-dir-handle';
const MAX_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB

export class FileSystemStorageService {
  private _dirHandle: FileSystemDirectoryHandle | null = null;

  // ── Propietats ────────────────────────────────────────────────────────────

  get hasFolder(): boolean {
    return this._dirHandle !== null;
  }

  get folderName(): string | null {
    return this._dirHandle?.name ?? null;
  }

  /** Comprova si el navegador suporta File System Access API */
  static isSupported(): boolean {
    return typeof window !== 'undefined' && 'showDirectoryPicker' in window;
  }

  // ── Autorització i selecció de carpeta ────────────────────────────────────

  /**
   * Intenta restaurar el handle de la sessió anterior (emmagatzemat a IndexedDB).
   * Si el permís ha caducat, retorna false (cal tornar a demanar amb un gest d'usuari).
   */
  async tryRestore(): Promise<boolean> {
    try {
      const stored = await get<FileSystemDirectoryHandle>(IDB_KEY);
      if (!stored) return false;
      // queryPermission és part de l'API File System Access (Chrome/Edge)
      // però no està als tipus estàndard de TypeScript
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const perm = await (stored as any).queryPermission({ mode: 'readwrite' });
      if (perm === 'granted') {
        this._dirHandle = stored;
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  /**
   * Torna a demanar permís per al handle guardat (requereix gest d'usuari: clic).
   * Retorna true si l'usuari accepta.
   */
  async requestStoredPermission(): Promise<boolean> {
    try {
      const stored = await get<FileSystemDirectoryHandle>(IDB_KEY);
      if (!stored) return false;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const perm = await (stored as any).requestPermission({ mode: 'readwrite' });
      if (perm === 'granted') {
        this._dirHandle = stored;
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  /** Obre el diàleg de selecció de carpeta (requereix gest d'usuari). */
  async pickFolder(): Promise<boolean> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const handle = await (window as any).showDirectoryPicker({ mode: 'readwrite' });
      this._dirHandle = handle;
      await set(IDB_KEY, handle);
      return true;
    } catch {
      return false; // l'usuari va cancel·lar
    }
  }

  // ── JSON (dades de la fitxa) ──────────────────────────────────────────────

  async saveJson(filename: string, data: unknown): Promise<void> {
    if (!this._dirHandle) throw new Error('Carpeta no seleccionada');
    const fh = await this._dirHandle.getFileHandle(filename, { create: true });
    const writable = await fh.createWritable();
    await writable.write(JSON.stringify(data, null, 2));
    await writable.close();
  }

  async readJson(filename: string): Promise<unknown | null> {
    if (!this._dirHandle) return null;
    try {
      const fh = await this._dirHandle.getFileHandle(filename);
      const file = await fh.getFile();
      return JSON.parse(await file.text());
    } catch {
      return null;
    }
  }

  // ── Imatges ───────────────────────────────────────────────────────────────

  private async getImageDir(slug: string): Promise<FileSystemDirectoryHandle> {
    if (!this._dirHandle) throw new Error('Carpeta no seleccionada');
    return this._dirHandle.getDirectoryHandle(`${slug}-imatges`, { create: true });
  }

  /**
   * Guarda un fitxer d'imatge a la subcarpeta `{slug}-imatges/`.
   * @returns El nom de fitxer generat.
   * @throws Error si supera MAX_IMAGE_BYTES.
   */
  async saveImage(slug: string, file: File, key: string, idx: number): Promise<string> {
    if (file.size > MAX_IMAGE_BYTES) {
      throw new Error(
        `La imagen supera los 3 MB / L'image dépasse 3 Mo / A imagem excede 3 MB`
      );
    }
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const safeName = key.replace(/[^a-z0-9-_]/gi, '-');
    const filename = `${safeName}-img${idx}.${ext}`;
    const dir = await this.getImageDir(slug);
    const fh = await dir.getFileHandle(filename, { create: true });
    const writable = await fh.createWritable();
    await writable.write(await file.arrayBuffer());
    await writable.close();
    return filename;
  }

  /** Llegeix una imatge i retorna un Blob (null si no existeix). */
  async readImage(slug: string, filename: string): Promise<Blob | null> {
    try {
      const dir = await this.getImageDir(slug);
      const fh = await dir.getFileHandle(filename);
      return await fh.getFile();
    } catch {
      return null;
    }
  }

  /** Esborra un fitxer d'imatge de la subcarpeta. */
  async deleteImage(slug: string, filename: string): Promise<void> {
    try {
      const dir = await this.getImageDir(slug);
      await dir.removeEntry(filename);
    } catch {
      // ignora si no existeix
    }
  }

  /** Guarda un buffer de bytes (p.ex. un Excel) directament a la carpeta. */
  async saveBinary(filename: string, buffer: ArrayBuffer): Promise<void> {
    if (!this._dirHandle) throw new Error('Carpeta no seleccionada');
    const fh = await this._dirHandle.getFileHandle(filename, { create: true });
    const writable = await fh.createWritable();
    await writable.write(buffer);
    await writable.close();
  }
}

// Singleton exportat
export const fileStorage = new FileSystemStorageService();
