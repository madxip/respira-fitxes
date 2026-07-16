import type { FitxaContent } from '../types';

export const fitxa4: FitxaContent = {
  slug: 'fitxa-4',
  fitxaLabel: 'Fitxa 4',

  title: {
    primary: 'FICHA 4. CONSTRUCCIÓN DEL RELATO TERRITORIAL',
    secondary:
      'FICHE 4. CONSTRUCTION DU RÉCIT TERRITORIAL\nFICHA 4. CONSTRUÇÃO DA NARRATIVA TERRITORIAL',
  },

  sections: [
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
      id: 'data',
      label: 'Fecha / Date / Data:',
      variant: 'date',
    },

    // ---------- Secció 1 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '1. HILO CONDUCTOR',
        secondary: 'FIL CONDUCTEUR / FIO CONDUTOR',
      },
    },
    {
      kind: 'field',
      id: 'hilo-conductor',
      label:
        '¿Cuál es la gran idea que explica el territorio? / Quelle est la grande idée qui explique le territoire ? / Qual é a grande ideia que explica o território?',
      variant: 'block',
    },

    // ---------- Secció 2 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '2. ESTRUCTURA DEL RELATO',
        secondary: 'STRUCTURE DU RÉCIT / ESTRUTURA DA NARRATIVA',
      },
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'estructura-relat',
          columns: [
            {
              key: 'ordre',
              header: { primary: 'Orden', secondary: 'Ordre / Ordem' },
              widthPct: 10,
            },
            {
              key: 'nodo',
              header: { primary: 'Nodo', secondary: 'Nœud / Nó' },
              widthPct: 40,
            },
            {
              key: 'funcio',
              header: { primary: 'Función en el relato', secondary: 'Fonction dans le récit / Função na narrativa' },
            },
          ],
          initialRows: 5,
        },
      ],
    },

    // ---------- Secció 3 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '3. MENSAJES PRINCIPALES',
        secondary: 'MESSAGES PRINCIPAUX / MENSAGENS PRINCIPAIS',
      },
    },
    {
      kind: 'field',
      id: 'missatge-1',
      label: 'Mensaje 1 / Message 1 / Mensagem 1:',
      variant: 'block',
    },
    {
      kind: 'field',
      id: 'missatge-2',
      label: 'Mensaje 2 / Message 2 / Mensagem 2:',
      variant: 'block',
    },
    {
      kind: 'field',
      id: 'missatge-3',
      label: 'Mensaje 3 / Message 3 / Mensagem 3:',
      variant: 'block',
    },
    {
      kind: 'field',
      id: 'missatge-4',
      label: 'Mensaje 4 / Message 4 / Mensagem 4:',
      variant: 'block',
    },

    // ---------- Secció 4 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '4. SÍNTESIS INTERPRETATIVA',
        secondary: 'SYNTHÈSE INTERPRÉTATIVE / SÍNTESE INTERPRETATIVA',
      },
    },
    {
      kind: 'field',
      id: 'sintesi-interpretativa',
      label:
        'Redactar una narrativa integrada del territorio / Rédiger un récit intégré du territoire / Redigir uma narrativa integrada do território:',
      variant: 'block',
    },

    // ---------- Secció 5 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '5. POSIBLES ACTUACIONES DE MEDIACIÓN',
        secondary: 'ACTIONS DE MÉDIATION ENVISAGEABLES / POSSÍVEIS AÇÕES DE MEDIAÇÃO',
      },
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'actuacions-mediacio',
          columns: [
            {
              key: 'actuacio',
              header: { primary: 'Actuación propuesta', secondary: 'Action proposée / Ação proposta' },
              widthPct: 55,
            },
            {
              key: 'nodos-implicats',
              header: { primary: 'Nodos implicados', secondary: 'Nœuds impliqués / Nós envolvidos' },
            },
          ],
          initialRows: 4,
        },
      ],
    },

    // ---------- Secció 6 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '6. PRIORIZACIÓN',
        secondary: 'PRIORISATION / PRIORIZAÇÃO',
      },
    },
    {
      kind: 'checklist',
      id: 'prioritzacio-impacte',
      items: [
        'Impacto alto / Impact élevé / Impacto alto',
        'Impacto medio / Impact moyen / Impacto médio',
        'Impacto bajo / Impact faible / Impacto baixo',
      ],
      columns: 1,
      observationsLabel:
        'Justificación impacto / Justification impact / Justificação impacto:',
    },
    {
      kind: 'checklist',
      id: 'prioritzacio-viabilitat',
      items: [
        'Viabilidad alta / Faisabilité élevée / Viabilidade alta',
        'Viabilidad media / Faisabilité moyenne / Viabilidade média',
        'Viabilidad baja / Faisabilité faible / Viabilidade baixa',
      ],
      columns: 1,
      observationsLabel:
        'Justificación viabilidad / Justification faisabilité / Justificação viabilidade:',
    },
    {
      kind: 'checklist',
      id: 'prioritzacio-cost',
      items: [
        'Coste alto / Coût élevé / Custo alto',
        'Coste medio / Coût moyen / Custo médio',
        'Coste bajo / Coût faible / Custo baixo',
      ],
      columns: 1,
      observationsLabel:
        'Justificación coste / Justification coût / Justificação custo:',
    },
    {
      kind: 'checklist',
      id: 'prioritzacio-capacitat',
      items: [
        'Capacidad transformadora alta / Capacité transformatrice élevée / Capacidade transformadora alta',
        'Capacidad transformadora media / Capacité transformatrice moyenne / Capacidade transformadora média',
        'Capacidad transformadora baja / Capacité transformatrice faible / Capacidade transformadora baixa',
      ],
      columns: 1,
      observationsLabel:
        'Justificación capacidad transformadora / Justification capacité transformatrice / Justificação capacidade transformadora:',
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
      id: 'resultat-fitxa4',
      columns: 1,
      items: [
        'Relato Territorial validado / Récit territorial validé / Narrativa territorial validada',
        'Actuaciones priorizadas / Actions priorisées / Ações priorizadas',
        'Actuación piloto seleccionada y planificada / Action pilote sélectionnée et planifiée / Ação-piloto selecionada e planeada',
      ],
    },
  ],
};
