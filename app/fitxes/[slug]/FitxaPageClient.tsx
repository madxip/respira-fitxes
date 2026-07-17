'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import FitxaTemplate from '../../../components/FitxaTemplate';
import { exportToExcel } from '../../../utils/exportExcelFull';
import { fileStorage, FileSystemStorageService } from '../../../utils/fileSystemStorage';
import {
  serializeFromLocalStorage,
  deserializeToLocalStorage,
  hashFitxaLocalStorage,
  type FitxaSavedData,
} from '../../../utils/fitxaSerializer';
import type { FitxaContent } from '../../../content/types';

// ── Tipus d'estat ──────────────────────────────────────────────────────────

type FolderStatus = 'loading' | 'ready' | 'no-folder' | 'need-auth';
type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

// ── Funcions auxiliars ─────────────────────────────────────────────────────

function handlePrint() {
  window.print();
}

function doClear(slug: string) {
  document.querySelectorAll<HTMLElement>('.fillable').forEach((el) => { el.innerText = ''; });
  document.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((el) => { el.checked = false; });
  document.querySelectorAll<HTMLInputElement>('input[type="date"]').forEach((el) => { el.value = ''; });
  document.querySelectorAll<HTMLSelectElement>('select').forEach((el) => { el.selectedIndex = 0; });
  const keysToDelete: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(`${slug}:`)) keysToDelete.push(key);
  }
  keysToDelete.forEach((k) => localStorage.removeItem(k));
}

// ── Modal d'advertència ────────────────────────────────────────────────────

function ClearModal({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
      onClick={onCancel}
    >
      <div
        role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-desc"
        style={{ background: '#fff', borderRadius: 10, maxWidth: 480, width: '100%', padding: '32px 28px 24px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', border: '3px solid #c0392b' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 16 }}>
          <span style={{ fontSize: 32, lineHeight: 1, flexShrink: 0 }}>⚠️</span>
          <div>
            <h2 id="modal-title" style={{ margin: 0, fontSize: 17, fontWeight: 800, color: '#c0392b', lineHeight: 1.3 }}>
              ¡Atención! Se borrarán todos los datos
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12, color: '#888', fontStyle: 'italic' }}>
              Attention ! Toutes les données seront effacées · Atenção! Todos os dados serão apagados
            </p>
          </div>
        </div>
        <p id="modal-desc" style={{ margin: '0 0 24px', fontSize: 13.5, lineHeight: 1.6, color: '#333', background: '#fff5f5', border: '1px solid #fca5a5', borderRadius: 6, padding: '12px 14px' }}>
          Esta acción eliminará <strong>todo el contenido escrito</strong> en la ficha,
          incluidos textos, fechas, tablas y casillas marcadas.
          Los datos guardados en el navegador también se borrarán.{' '}
          <strong>Esta acción no se puede deshacer.</strong>
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button type="button" onClick={onCancel}
            style={{ padding: '9px 20px', fontSize: 13, fontWeight: 600, background: '#f3f4f6', color: '#374151', border: '1px solid #d1d5db', borderRadius: 6, cursor: 'pointer' }}>
            Cancelar / Annuler / Cancelar
          </button>
          <button type="button" onClick={onConfirm}
            style={{ padding: '9px 20px', fontSize: 13, fontWeight: 700, background: '#c0392b', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
            Sí, borrar todo / Oui, tout effacer / Sim, apagar tudo
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Modal bloquejant de selecció de carpeta ──────────────────────────────────

function FolderModal({
  status,
  onPickFolder,
  onRequestAuth,
}: {
  status: 'no-folder' | 'need-auth';
  onPickFolder: () => void;
  onRequestAuth: () => void;
}) {
  const isAuth = status === 'need-auth';

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: 'rgba(0,20,60,0.72)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
        backdropFilter: 'blur(3px)',
      }}
    >
      <div
        role="dialog" aria-modal="true" aria-labelledby="folder-modal-title"
        style={{
          background: '#fff', borderRadius: 12, maxWidth: 520, width: '100%',
          padding: '36px 32px 28px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.35)',
          border: '3px solid #003399',
        }}
      >
        {/* Capçalera */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
          <span style={{ fontSize: 40, lineHeight: 1, flexShrink: 0 }}>📁</span>
          <div>
            <h2 id="folder-modal-title"
              style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#003399', lineHeight: 1.3 }}>
              {isAuth
                ? 'Re-autorizar acceso a la carpeta'
                : 'Selecciona la carpeta de trabajo'}
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12, color: '#666', fontStyle: 'italic' }}>
              {isAuth
                ? 'Re-autoriser le dossier · Re-autorizar a pasta'
                : 'Choisir le dossier de travail · Selecionar a pasta de trabalho'}
            </p>
          </div>
        </div>

        {/* Cos del missatge */}
        <div style={{
          background: '#f0f4ff', border: '1px solid #c7d4f5',
          borderRadius: 8, padding: '14px 16px', marginBottom: 24,
          fontSize: 13.5, lineHeight: 1.7, color: '#1c1c3c',
        }}>
          {isAuth ? (
            <>
              <strong>El navegador necesita que re-autorices el acceso</strong> a la carpeta
              que seleccionaste en una sesión anterior.<br />
              <em style={{ fontSize: 12.5, color: '#555' }}>
                Le navigateur a besoin que vous re-autorisiez l&apos;accès au dossier sélectionné lors d&apos;une session précédente.<br />
                O navegador precisa que re-autorize o acesso à pasta selecionada numa sessão anterior.
              </em><br /><br />
              Haz clic en el botón para recuperar todos los datos guardados.
            </>
          ) : (
            <>
              <strong>Los datos deben guardarse en una carpeta del disco duro</strong>
              {' '}(local o de red compartida, p.ej. <code style={{ background: '#e0e7ff', borderRadius: 3, padding: '1px 5px' }}>Z:\ RESPIRA\ fichas</code>).<br />
              <em style={{ fontSize: 12.5, color: '#555' }}>
                Les données doivent être enregistrées dans un dossier du disque dur (local ou réseau partagé).<br />
                Os dados devem ser guardados numa pasta do disco rígido (local ou rede partilhada).
              </em><br /><br />
              Selecciona la carpeta donde se guardarán automáticamente los archivos de cada ficha y las imágenes adjuntas. Una vez seleccionada, el formulario se abrirá.<br />
              <em style={{ fontSize: 12.5, color: '#555' }}>
                Choisissez le dossier où seront enregistrés automatiquement les fichiers de chaque fiche et les images jointes. Une fois sélectionné, le formulaire s&apos;ouvrira.<br />
                Selecione a pasta onde serão guardados automaticamente os ficheiros de cada ficha e as imagens anexadas. Depois de selecionada, o formulário abrirá.
              </em>
            </>
          )}
        </div>

        {/* Botó principal */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={isAuth ? onRequestAuth : onPickFolder}
            style={{
              padding: '13px 32px', fontSize: 15, fontWeight: 700,
              background: '#003399', color: '#fff',
              border: 'none', borderRadius: 8, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: '0 4px 16px rgba(0,51,153,0.3)',
              transition: 'background 0.15s',
            }}
          >
            {isAuth ? '🔓 Re-autorizar / Re-autoriser / Re-autorizar' : '📁 Seleccionar carpeta / Choisir le dossier / Selecionar a pasta'}
          </button>
        </div>

        <p style={{ marginTop: 16, textAlign: 'center', fontSize: 11.5, color: '#999' }}>
          ⚠ Requiere Chrome o Edge · Nécessite Chrome ou Edge · Requer Chrome ou Edge
        </p>
      </div>
    </div>
  );
}

// ── Banner mínim (només quan carpeta ja triada) ───────────────────────────────

function FolderReadyBanner({
  folderName, saveStatus, lastSaved, onPickFolder,
}: {
  folderName: string | null;
  saveStatus: SaveStatus;
  lastSaved: string;
  onPickFolder: () => void;
}) {
  const saveLabel =
    saveStatus === 'saving' ? '⏳ Guardant...' :
    saveStatus === 'saved'  ? `✓ Guardat ${lastSaved}` :
    saveStatus === 'error'  ? '⚠ Error en guardar' : '';

  return (
    <div className="folder-banner folder-banner--ready no-print">
      <span>📁 <strong>{folderName}</strong></span>
      {saveLabel && <span className="folder-save-status">{saveLabel}</span>}
      <button type="button" className="folder-change-btn" onClick={onPickFolder}>
        Canviar carpeta
      </button>
    </div>
  );
}


// ── Component principal ────────────────────────────────────────────────────

export default function FitxaPageClient({ content }: { content: FitxaContent }) {
  const slug = content.slug;

  const [showClearModal, setShowClearModal] = useState(false);
  const [dataReady, setDataReady] = useState(false);
  const [formKey, setFormKey] = useState(0); // força re-mount de FitxaTemplate en carregar dades

  const [folderStatus, setFolderStatus] = useState<FolderStatus>('loading');
  const [folderName, setFolderName] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [lastSaved, setLastSaved] = useState('');

  const lastHashRef = useRef('');
  const saveTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Inicialització: restaura carpeta i carrega dades ──────────────────────

  useEffect(() => {
    async function init() {
      if (!FileSystemStorageService.isSupported()) {
        setFolderStatus('no-folder');
        setDataReady(true);
        return;
      }

      const restored = await fileStorage.tryRestore();
      if (restored) {
        await loadFromFile();
        setFolderStatus('ready');
        setFolderName(fileStorage.folderName);
      } else {
        // Comprova si hi havia una carpeta guardada (necessita re-autorització)
        try {
          const { get } = await import('idb-keyval');
          const stored = await get('respira-fs-dir-handle');
          setFolderStatus(stored ? 'need-auth' : 'no-folder');
        } catch {
          setFolderStatus('no-folder');
        }
      }
      setDataReady(true);
    }
    init();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  async function loadFromFile() {
    const data = await fileStorage.readJson(`${slug}.json`);
    if (data) {
      deserializeToLocalStorage(slug, data as FitxaSavedData);
      setFormKey((k) => k + 1); // re-munta el formulari amb les dades noves
    }
  }

  // ── Auto-save cada 3 segons (només si hi ha carpeta) ─────────────────────

  useEffect(() => {
    if (folderStatus !== 'ready') return;

    saveTimerRef.current = setInterval(async () => {
      const hash = hashFitxaLocalStorage(slug);
      if (hash === lastHashRef.current) return; // res ha canviat
      lastHashRef.current = hash;

      setSaveStatus('saving');
      try {
        const data = serializeFromLocalStorage(slug);
        await fileStorage.saveJson(`${slug}.json`, data);
        setLastSaved(new Date().toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' }));
        setSaveStatus('saved');
      } catch {
        setSaveStatus('error');
      }
    }, 3000);

    return () => {
      if (saveTimerRef.current) clearInterval(saveTimerRef.current);
    };
  }, [folderStatus, slug]);

  // ── Accions de l'usuari ───────────────────────────────────────────────────

  const handlePickFolder = useCallback(async () => {
    const ok = await fileStorage.pickFolder();
    if (!ok) return;

    setFolderName(fileStorage.folderName);

    // Intenta carregar dades existents de la nova carpeta
    const existing = await fileStorage.readJson(`${slug}.json`);
    if (existing) {
      deserializeToLocalStorage(slug, existing as FitxaSavedData);
      setFormKey((k) => k + 1);
    } else {
      // Guarda l'estat actual a la nova carpeta
      const data = serializeFromLocalStorage(slug);
      await fileStorage.saveJson(`${slug}.json`, data);
    }

    lastHashRef.current = hashFitxaLocalStorage(slug);
    setFolderStatus('ready');
    setSaveStatus('saved');
    setLastSaved(new Date().toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' }));
  }, [slug]);

  const handleRequestAuth = useCallback(async () => {
    const ok = await fileStorage.requestStoredPermission();
    if (!ok) return;
    await loadFromFile();
    setFolderStatus('ready');
    setFolderName(fileStorage.folderName);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  function handleConfirmClear() {
    doClear(slug);
    setShowClearModal(false);
    lastHashRef.current = '';
  }

  async function handleExportExcel() {
    try {
      // Guarda primer per tenir les dades actualitzades
      if (folderStatus === 'ready') {
        const data = serializeFromLocalStorage(slug);
        await fileStorage.saveJson(`${slug}.json`, data);
      }
      await exportToExcel(content);
    } catch (err) {
      console.error('Error exportant Excel:', err);
      alert(
        `Error al exportar Excel / Erreur export Excel / Erro exportar Excel:\n\n${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────

  // Mentre carrega: spinner
  if (!dataReady || folderStatus === 'loading') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '40vh', fontSize: 14, color: '#666' }}>
        ⏳ Carregant dades...
      </div>
    );
  }

  // Fins que no hi ha carpeta: modal bloquejant (el formulari NO es renderitza)
  if (folderStatus === 'no-folder' || folderStatus === 'need-auth') {
    return (
      <FolderModal
        status={folderStatus}
        onPickFolder={handlePickFolder}
        onRequestAuth={handleRequestAuth}
      />
    );
  }

  // Carpeta triada: formulari complet
  return (
    <>
      {showClearModal && (
        <ClearModal onConfirm={handleConfirmClear} onCancel={() => setShowClearModal(false)} />
      )}

      {/* Banner verd amb nom de carpeta i estat de guardatge */}
      <FolderReadyBanner
        folderName={folderName}
        saveStatus={saveStatus}
        lastSaved={lastSaved}
        onPickFolder={handlePickFolder}
      />

      {/* Barra d'eines */}
      <div className="toolbar no-print">
        <div className="msg">
          Logotipo oficial, márgenes 16,4mm y tipografía Open Sans según el Manual de Identidad
          2021-2027. Active «Gráficos de fondo» en el diálogo de impresión.
        </div>
        <div className="actions">
          <button type="button" className="secondary" onClick={() => setShowClearModal(true)}>
            Borrar / Effacer / Apagar
          </button>
          <button type="button" className="secondary" onClick={handleExportExcel}>
            ⬇ Exportar Excel
          </button>
          <button type="button" onClick={handlePrint}>
            🖨️ Imprimir / Imprimer / Imprimir
          </button>
        </div>
      </div>

      {/* Formulari */}
      <div className="sheet-wrap">
        <FitxaTemplate key={formKey} content={content} />
      </div>
    </>
  );
}
