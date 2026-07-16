'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { fitxes } from '../content/registry';
import type { FitxaContent } from '../content/types';

/**
 * Agrupa les fitxes per "família": fitxa-1, fitxa-2-nodo-* (com a grup),
 * fitxa-3, fitxa-4. Dins cada família, les fitxa-2 es llisten juntes.
 */
function groupFitxes(list: FitxaContent[]): Array<{
  isGroup: boolean;
  items: FitxaContent[];
}> {
  const result: Array<{ isGroup: boolean; items: FitxaContent[] }> = [];
  const nodoGroup: FitxaContent[] = [];

  for (const f of list) {
    if (f.slug.startsWith('fitxa-2-nodo-')) {
      nodoGroup.push(f);
    } else {
      if (nodoGroup.length > 0) {
        result.push({ isGroup: true, items: [...nodoGroup] });
        nodoGroup.length = 0;
      }
      result.push({ isGroup: false, items: [f] });
    }
  }
  if (nodoGroup.length > 0) {
    result.push({ isGroup: true, items: nodoGroup });
  }

  return result;
}

export default function HomePage() {
  const list = Object.values(fitxes);
  const grouped = groupFitxes(list);

  // Llegeix els noms provisionals dels nodes des de localStorage
  const [nodeNames, setNodeNames] = useState<Record<string, string>>({});

  useEffect(() => {
    const names: Record<string, string> = {};
    for (const f of list) {
      if (f.slug.startsWith('fitxa-2-nodo-')) {
        const v = localStorage.getItem(`${f.slug}:field:nom-nodo`);
        if (v && v.trim()) names[f.slug] = v.trim();
      }
    }
    setNodeNames(names);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main style={{
      maxWidth: 700,
      margin: '60px auto',
      padding: '0 24px',
      fontFamily: 'system-ui, sans-serif',
    }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: '#002266' }}>
        RESPIRA — Interreg Sudoe
      </h1>
      <p style={{ fontSize: 13, color: '#555', marginBottom: 36 }}>
        Selecciona una ficha / Sélectionnez une fiche / Selecione uma ficha
      </p>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {grouped.map((group, gi) =>
          group.isGroup ? (
            /* ── Grup de nodes Fitxa 2 ── */
            <li key={`group-${gi}`} style={{ marginBottom: 28 }}>
                {/* Capçalera estilitzada igual que la resta de fitxes */}
                <div style={{
                  borderLeft: '3px solid #002266',
                  paddingLeft: 16,
                  marginBottom: 12,
                }}>
                  <span style={{ display: 'block', fontWeight: 700, fontSize: 15, color: '#002266' }}>
                    FICHA 2. CONSTRUCCIÓN DEL NODO
                  </span>
                  <span style={{ display: 'block', fontSize: 12, color: '#666', marginTop: 2 }}>
                    FICHE 2. CONSTRUCTION DU NŒUD
                  </span>
                  <span style={{ display: 'block', fontSize: 12, color: '#666', marginTop: 2 }}>
                    FICHA 2. CONSTRUÇÃO DO NÓ
                  </span>
                </div>

              {/* Llista de nodes */}
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {group.items.map((fitxa) => {
                  const nodeNum = fitxa.slug.split('-').pop();
                  const nomNodo = nodeNames[fitxa.slug];
                  return (
                    <li key={fitxa.slug} style={{ marginBottom: 6 }}>
                      <Link
                        href={`/fitxes/${fitxa.slug}`}
                        style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 10 }}
                      >
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          minWidth: 28,
                          height: 28,
                          background: nomNodo ? '#002266' : '#e8eaf5',
                          color: nomNodo ? '#fff' : '#6b7280',
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 700,
                          flexShrink: 0,
                        }}>
                          {nodeNum}
                        </span>
                        <span>
                          <span style={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: '#002266',
                          }}>
                            {nomNodo || (
                              <span style={{ color: '#9ca3af', fontStyle: 'italic', fontWeight: 400 }}>
                                Nodo {nodeNum} — (sin nombre / sans nom / sem nome)
                              </span>
                            )}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ) : (
            /* ── Fitxa individual (1, 3, 4) ── */
            <li key={group.items[0].slug} style={{
              marginBottom: 20,
              borderLeft: '3px solid #002266',
              paddingLeft: 16,
            }}>
              <Link
                href={`/fitxes/${group.items[0].slug}`}
                style={{ textDecoration: 'none' }}
              >
                <span style={{ display: 'block', fontWeight: 700, fontSize: 15, color: '#002266' }}>
                  {group.items[0].title.primary}
                </span>
                {group.items[0].title.secondary?.split('\n').map((line, i) => (
                  <span key={i} style={{ display: 'block', fontSize: 12, color: '#666', marginTop: 2 }}>
                    {line}
                  </span>
                ))}
              </Link>
            </li>
          )
        )}
      </ul>
    </main>
  );
}
