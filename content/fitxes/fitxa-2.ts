import type { FitxaContent, Section } from '../types';

/**
 * Seccions comunes a tots els nodes de la Fitxa 2.
 * S'extreuen com a constant perquè la factory no les dupliqui en memòria
 * — tots els nodes comparteixen la mateixa estructura (diferent slug/label).
 */
const FITXA2_SECTIONS: Section[] = [
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: 'INFORMACIÓN GENERAL',
      secondary: 'INFORMATIONS GÉNÉRALES / INFORMAÇÕES GERAIS',
    },
  },
  {
    kind: 'field',
    id: 'territori',
    label: 'Territorio / Territoire / Território:',
    variant: 'line',
  },
  {
    kind: 'field',
    id: 'nom-nodo',
    label: 'Nombre provisional del nodo / Nom provisoire du nœud / Nome provisório do nó:',
    variant: 'line',
  },
  {
    kind: 'field',
    id: 'responsable',
    label: 'Responsable(s) / Responsable(s) / Responsável(eis):',
    variant: 'line',
  },
  {
    kind: 'field',
    id: 'data',
    label: 'Fecha / Date / Data:',
    variant: 'date',
  },

  // ---------- Secció 1 ----------
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: '1. PROCESO TERRITORIAL IDENTIFICADO',
      secondary: 'PROCESSUS TERRITORIAL IDENTIFIÉ / PROCESSO TERRITORIAL IDENTIFICADO',
    },
  },
  {
    kind: 'field',
    id: 'proces-territorial',
    label:
      '¿Qué proceso ayuda a explicar este territorio? / Quel processus aide à expliquer ce territoire ? / Que processo ajuda a explicar este território? (histórico, social, ambiental, económico o cultural / historique, social, environnemental, économique ou culturel / histórico, social, ambiental, económico ou cultural)',
    variant: 'block',
  },
  {
    kind: 'field',
    id: 'justificacio-proces',
    label: 'Justificación / Justification / Justificação:',
    variant: 'block',
  },

  // ---------- Secció 2 ----------
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: '2. CONCEPTO INTEGRADOR',
      secondary: 'CONCEPT INTÉGRATEUR / CONCEITO INTEGRADOR',
    },
  },
  {
    kind: 'field',
    id: 'idea-tema',
    label:
      '¿Qué idea o tema sintetiza el proceso identificado? / Quelle idée ou quel thème synthétise le processus identifié ? / Que ideia ou tema sintetiza o processo identificado?',
    variant: 'block',
  },
  {
    kind: 'field',
    id: 'nom-definitiu-nodo',
    label: 'Nombre definitivo del nodo / Nom définitif du nœud / Nome definitivo do nó:',
    variant: 'line',
  },
  {
    kind: 'field',
    id: 'definicio-breu',
    label: 'Definición breve / Définition brève / Definição breve (2-4 líneas):',
    variant: 'block',
  },

  // ---------- Secció 3 ----------
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: '3. RECURSOS PATRIMONIALES ASOCIADOS',
      secondary: 'RESSOURCES PATRIMONIALES ASSOCIÉES / RECURSOS PATRIMONIAIS ASSOCIADOS',
    },
  },
  {
    kind: 'tableGroup',
    tables: [
      {
        id: 'recursos-naturals',
        title: {
          primary: 'Patrimonio natural',
          secondary: 'Patrimoine naturel / Património natural',
        },
        columns: [
          {
            key: 'recurs',
            header: { primary: 'Recurso', secondary: 'Ressource / Recurso' },
            widthPct: 50,
          },
          {
            key: 'paper-nodo',
            header: { primary: 'Papel en el nodo', secondary: 'Rôle dans le nœud / Papel no nó' },
          },
        ],
        initialRows: 3,
      },
      {
        id: 'recursos-culturals',
        title: {
          primary: 'Patrimonio cultural',
          secondary: 'Patrimoine culturel / Património cultural',
        },
        columns: [
          {
            key: 'recurs',
            header: { primary: 'Recurso', secondary: 'Ressource / Recurso' },
            widthPct: 50,
          },
          {
            key: 'paper-nodo',
            header: { primary: 'Papel en el nodo', secondary: 'Rôle dans le nœud / Papel no nó' },
          },
        ],
        initialRows: 3,
      },
      {
        id: 'recursos-memorialisticos',
        title: {
          primary: 'Patrimonio memorialístico',
          secondary: 'Patrimoine mémoriel / Património memorial',
        },
        columns: [
          {
            key: 'recurs',
            header: { primary: 'Recurso', secondary: 'Ressource / Recurso' },
            widthPct: 50,
          },
          {
            key: 'paper-nodo',
            header: { primary: 'Papel en el nodo', secondary: 'Rôle dans le nœud / Papel no nó' },
          },
        ],
        initialRows: 3,
      },
    ],
  },

  // ---------- Secció 4 ----------
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: '4. INTERPRETACIÓN DEL NODO',
      secondary: 'INTERPRÉTATION DU NŒUD / INTERPRETAÇÃO DO NÓ',
    },
  },
  {
    kind: 'field',
    id: 'interpretacio-nodo',
    label:
      '¿Qué nos permite entender este nodo sobre el territorio? / Que permet de comprendre ce nœud sur le territoire ? / O que este nó nos permite compreender sobre o território?',
    variant: 'block',
  },

  // ---------- Secció 5 ----------
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: '5. RELACIONES CON OTROS NODOS',
      secondary: 'RELATIONS AVEC D\'AUTRES NŒUDS / RELAÇÕES COM OUTROS NÓS',
    },
  },
  {
    kind: 'tableGroup',
    tables: [
      {
        id: 'relacions-nodos',
        columns: [
          {
            key: 'nodo-relacionat',
            header: { primary: 'Nodo relacionado', secondary: 'Nœud associé / Nó relacionado' },
            widthPct: 50,
          },
          {
            key: 'relacio',
            header: { primary: 'Relación existente', secondary: 'Relation existante / Relação existente' },
          },
        ],
        initialRows: 3,
      },
    ],
  },

  // ---------- Secció 6 ----------
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: '6. VERIFICACIÓN',
      secondary: 'VÉRIFICATION / VERIFICAÇÃO',
    },
  },
  {
    kind: 'checklist',
    id: 'verificacio-interpretativa',
    items: [
      'Explica un proceso y no solo un recurso / Explique un processus et pas seulement une ressource / Explica um processo e não apenas um recurso',
      'Integra recursos diversos / Intègre des ressources diverses / Integra recursos diversificados',
      'Tiene coherencia semántica / Possède une cohérence sémantique / Tem coerência semântica',
      'Es comprensible / Est compréhensible / É compreensível',
      'Las relaciones entre recursos son justificables / Les relations entre les ressources sont justifiables / As relações entre recursos são justificáveis',
      'No hay relaciones artificiales / Il n\'existe pas de relations artificielles / Não existem relações artificiais',
      'Existe continuidad narrativa / Il existe une continuité narrative / Existe continuidade narrativa',
      'Patrimonial / Patrimoniale / Patrimonial',
      'Temporal / Temporelle / Temporal',
      'Social / Sociale / Social',
      'Funcional / Fonctionnelle / Funcional',
      'Disciplinaria / Disciplinaire / Disciplinar',
    ],
    columns: 2,
  },

  // ---------- Secció 7 ----------
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: '7. VALIDACIÓN',
      secondary: 'VALIDATION / VALIDAÇÃO',
    },
  },
  {
    kind: 'tableGroup',
    tables: [
      {
        id: 'agents-consultats',
        title: {
          primary: 'Agentes consultados',
          secondary: 'Acteurs consultés / Atores consultados',
        },
        columns: [
          {
            key: 'agent',
            header: { primary: 'Agente', secondary: 'Acteur / Ator' },
            widthPct: 45,
          },
          {
            key: 'observacions',
            header: { primary: 'Observaciones', secondary: 'Observations / Observações' },
          },
        ],
        initialRows: 3,
      },
    ],
  },
  {
    kind: 'field',
    id: 'modificacions',
    label: 'Modificaciones incorporadas / Modifications incorporées / Modificações incorporadas:',
    variant: 'block',
  },

  // ---------- Resultat ----------
  {
    kind: 'heading',
    level: 2,
    title: {
      primary: 'RESULTADO',
      secondary: 'RÉSULTAT / RESULTADO',
    },
  },
  {
    kind: 'checklist',
    id: 'resultat-fitxa2',
    columns: 1,
    items: [
      'Nodo validado / Nœud validé / Nó validado',
      'Ficha completada / Fiche complétée / Ficha concluída',
      'Preparado para ser incorporada al Esquema Patrimonial / Prête à être intégrée au Schéma patrimonial / Preparada para integrar o Esquema Patrimonial',
    ],
  },
];

/**
 * Factory: genera una instància de Fitxa 2 per a un node concret (1–6).
 * Cada node té el seu propi slug i per tant el seu propi espai a localStorage.
 */
export function createFitxa2(nodeNum: number): FitxaContent {
  return {
    slug: `fitxa-2-nodo-${nodeNum}`,
    fitxaLabel: `Fitxa 2 · Nodo ${nodeNum}`,
    title: {
      primary: 'FICHA 2. CONSTRUCCIÓN DEL NODO',
      secondary: 'FICHE 2. CONSTRUCTION DU NŒUD\nFICHA 2. CONSTRUÇÃO DO NÓ',
    },
    sections: FITXA2_SECTIONS,
  };
}

// Les 6 instàncies exportades, llestes per registrar
export const fitxa2Nodes: FitxaContent[] = Array.from({ length: 6 }, (_, i) =>
  createFitxa2(i + 1),
);
