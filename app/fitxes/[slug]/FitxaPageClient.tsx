'use client';

import { useState } from 'react';
import { notFound as _notFound } from 'next/navigation';
import FitxaTemplate from '../../../components/FitxaTemplate';
import { exportToExcel } from '../../../utils/exportExcel';
import type { FitxaContent } from '../../../content/types';

function handlePrint() {
  window.print();
}

function doClear(slug: string) {
  document.querySelectorAll<HTMLElement>('.fillable').forEach((el) => {
    el.innerText = '';
  });
  document.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((el) => {
    el.checked = false;
  });
  document.querySelectorAll<HTMLInputElement>('input[type="date"]').forEach((el) => {
    el.value = '';
  });
  const keysToDelete: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(`${slug}:`)) {
      keysToDelete.push(key);
    }
  }
  keysToDelete.forEach((key) => localStorage.removeItem(key));
}

// ── Modal d'advertència ──────────────────────────────────────────────────────

interface ClearModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

function ClearModal({ onConfirm, onCancel }: ClearModalProps) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.55)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
      onClick={onCancel}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-desc"
        style={{
          background: '#fff',
          borderRadius: 10,
          maxWidth: 480,
          width: '100%',
          padding: '32px 28px 24px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          border: '3px solid #c0392b',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 16 }}>
          <span style={{ fontSize: 32, lineHeight: 1, flexShrink: 0 }}>⚠️</span>
          <div>
            <h2
              id="modal-title"
              style={{ margin: 0, fontSize: 17, fontWeight: 800, color: '#c0392b', lineHeight: 1.3 }}
            >
              ¡Atención! Se borrarán todos los datos
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12, color: '#888', fontStyle: 'italic' }}>
              Attention ! Toutes les données seront effacées · Atenção! Todos os dados serão apagados
            </p>
          </div>
        </div>

        <p
          id="modal-desc"
          style={{
            margin: '0 0 24px',
            fontSize: 13.5,
            lineHeight: 1.6,
            color: '#333',
            background: '#fff5f5',
            border: '1px solid #fca5a5',
            borderRadius: 6,
            padding: '12px 14px',
          }}
        >
          Esta acción eliminará <strong>todo el contenido escrito</strong> en la ficha,
          incluidos textos, fechas, tablas y casillas marcadas.
          Los datos guardados en el navegador también se borrarán.{' '}
          <strong>Esta acción no se puede deshacer.</strong>
        </p>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '9px 20px',
              fontSize: 13,
              fontWeight: 600,
              background: '#f3f4f6',
              color: '#374151',
              border: '1px solid #d1d5db',
              borderRadius: 6,
              cursor: 'pointer',
            }}
          >
            Cancelar / Annuler / Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            style={{
              padding: '9px 20px',
              fontSize: 13,
              fontWeight: 700,
              background: '#c0392b',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
            }}
          >
            Sí, borrar todo / Oui, tout effacer / Sim, apagar tudo
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Component principal (client) ─────────────────────────────────────────────

export default function FitxaPageClient({ content }: { content: FitxaContent }) {
  const slug = content.slug;
  const [showClearModal, setShowClearModal] = useState(false);

  function handleConfirmClear() {
    doClear(slug);
    setShowClearModal(false);
  }

  return (
    <>
      {showClearModal && (
        <ClearModal
          onConfirm={handleConfirmClear}
          onCancel={() => setShowClearModal(false)}
        />
      )}

      <div className="toolbar no-print">
        <div className="msg">
          Logotipo oficial, márgenes 16,4mm y tipografía Open Sans según el Manual de Identidad
          2021-2027. Active «Gráficos de fondo» en el diálogo de impresión.
        </div>
        <div className="actions">
          <button type="button" className="secondary" onClick={() => setShowClearModal(true)}>
            Borrar / Effacer / Apagar
          </button>
          <button type="button" className="secondary" onClick={() => exportToExcel(content)}>
            ⬇ Exportar Excel
          </button>
          <button type="button" onClick={handlePrint}>
            🖨️ Imprimir / Imprimer / Imprimir
          </button>
        </div>
      </div>

      <div className="sheet-wrap">
        <FitxaTemplate content={content} />
      </div>
    </>
  );
}
