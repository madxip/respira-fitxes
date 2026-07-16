import type { FitxaContent } from '../types';

export const fitxa3: FitxaContent = {
  slug: 'fitxa-3',
  fitxaLabel: 'Fitxa 3',

  title: {
    primary: 'FICHA 3. CONSTRUCCIÓN DEL ESQUEMA PATRIMONIAL',
    secondary:
      'FICHE 3. CONSTRUCTION DU SCHÉMA PATRIMONIAL\nFICHA 3. CONSTRUÇÃO DO ESQUEMA PATRIMONIAL',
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
        primary: '1. NODOS VALIDADOS',
        secondary: 'NŒUDS VALIDÉS / NÓS VALIDADOS',
      },
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'nodos-validats',
          columns: [
            {
              key: 'nodo',
              header: { primary: 'Nodo', secondary: 'Nœud / Nó' },
              widthPct: 70,
            },
            {
              key: 'fitxa',
              header: { primary: 'Ficha disponible', secondary: 'Fiche disponible / Ficha disponível' },
            },
          ],
          initialRows: 5,
        },
      ],
    },

    // ---------- Secció 2 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '2. RELACIONES ENTRE NODOS',
        secondary: 'RELATIONS ENTRE NŒUDS / RELAÇÕES ENTRE NÓS',
      },
    },
    {
      kind: 'field',
      id: 'descripcio-connexions',
      label:
        'Descripción de las principales conexiones detectadas / Description des principales connexions détectées / Descrição das principais ligações identificadas:',
      variant: 'block',
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'relacions-nodos',
          columns: [
            {
              key: 'nodo-a',
              header: { primary: 'Nodo A', secondary: 'Nœud A / Nó A' },
              widthPct: 30,
            },
            {
              key: 'nodo-b',
              header: { primary: 'Nodo B', secondary: 'Nœud B / Nó B' },
              widthPct: 30,
            },
            {
              key: 'tipus-relacio',
              header: { primary: 'Tipo de relación', secondary: 'Type de relation / Tipo de relação' },
            },
          ],
          initialRows: 4,
        },
      ],
    },

    // ---------- Secció 3 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '3. RECURSOS DE CONEXIÓN',
        secondary: 'RESSOURCES DE CONNEXION / RECURSOS DE LIGAÇÃO',
      },
    },
    {
      kind: 'field',
      id: 'recursos-connexio-info',
      label:
        '¿Qué recursos participan en más de un nodo? / Quelles ressources participent à plus d\'un nœud ? / Que recursos participam em mais de um nó?',
      variant: 'block',
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'recursos-connexio',
          columns: [
            {
              key: 'recurs',
              header: { primary: 'Recurso', secondary: 'Ressource / Recurso' },
              widthPct: 50,
            },
            {
              key: 'nodos-connecta',
              header: { primary: 'Nodos que conecta', secondary: 'Nœuds reliés / Nós que conecta' },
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
        primary: '4. ESTRUCTURA GENERAL DEL SISTEMA',
        secondary: 'STRUCTURE GÉNÉRALE DU SYSTÈME / ESTRUTURA GERAL DO SISTEMA',
      },
    },
    {
      kind: 'field',
      id: 'lectura-integrada',
      label:
        '¿Qué lectura integrada ofrece el conjunto de los nodos? / Quelle lecture intégrée offre l\'ensemble des nœuds ? / Que leitura integrada oferece o conjunto dos nós?',
      variant: 'block',
    },

    // ---------- Secció 5 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '5. REPRESENTACIÓN GRÁFICA',
        secondary: 'REPRÉSENTATION GRAPHIQUE / REPRESENTAÇÃO GRÁFICA',
      },
    },
    {
      kind: 'field',
      id: 'representacio-grafica',
      label:
        '(Insertar aquí el esquema patrimonial / Insérer ici le schéma patrimonial / Inserir aqui o esquema patrimonial)',
      variant: 'block',
    },

    // ---------- Secció 6 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '6. VERIFICACIÓN DEL ESQUEMA',
        secondary: 'VÉRIFICATION DU SCHÉMA / VERIFICAÇÃO DO ESQUEMA',
      },
    },
    {
      kind: 'checklist',
      id: 'verificacio-esquema',
      columns: 1,
      items: [
        'Todos los nodos están representados / Tous les nœuds sont représentés / Todos os nós estão representados',
        'Todos los recursos principales están vinculados / Toutes les ressources principales sont reliées / Todos os recursos principais estão ligados',
        'Las relaciones están justificadas / Les relations sont justifiées / As relações estão justificadas',
        'Hay recursos de conexión / Il existe des ressources de connexion / Existem recursos de ligação',
        'El esquema es comprensible / Le schéma est compréhensible / O esquema é compreensível',
        'Existe una interpretación territorial integrada / Il existe une interprétation territoriale intégrée / Existe uma interpretação territorial integrada',
      ],
    },

    // ---------- Secció 7 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '7. VALIDACIÓN PARTICIPATIVA',
        secondary: 'VALIDATION PARTICIPATIVE / VALIDAÇÃO PARTICIPATIVA',
      },
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'participants-validacio',
          title: {
            primary: 'Participantes',
            secondary: 'Participants / Participantes',
          },
          columns: [
            {
              key: 'entitat',
              header: { primary: 'Entidad o agente', secondary: 'Entité ou acteur / Entidade ou ator' },
              widthPct: 40,
            },
            {
              key: 'aportacions',
              header: { primary: 'Principales aportaciones', secondary: 'Principales contributions / Principais contributos' },
            },
            {
              key: 'imatges',
              header: { primary: 'Imágenes', secondary: 'Images / Imagens' },
              widthPct: 14,
              imageUpload: true,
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
      id: 'resultat-fitxa3',
      columns: 1,
      items: [
        'Esquema Patrimonial validado / Schéma patrimonial validé / Esquema Patrimonial validado',
        'Preparado para la construcción del Relato Territorial / Prêt pour la construction du Récit territorial / Preparado para a construção da Narrativa Territorial',
      ],
    },
  ],
};
