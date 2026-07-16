import type { FitxaContent } from '../types';

export const fitxa1: FitxaContent = {
  slug: 'fitxa-1',
  fitxaLabel: 'Fitxa 1',

  title: {
    primary: 'FICHA 1. INVENTARIO PATRIMONIAL Y MAPA DE AGENTES',
    secondary:
      'FICHE 1. INVENTAIRE PATRIMONIAL ET CARTE DES ACTEURS\nFICHA 1. INVENTÁRIO PATRIMONIAL E MAPA DE ATORES',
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
      id: 'territori-estudi',
      label: "Territorio de estudio / Territoire d'étude / Território de estudo:",
      variant: 'line',
    },
    {
      kind: 'field',
      id: 'entitat-responsable',
      label: 'Entidad responsable / Entité responsable / Entidade responsável:',
      variant: 'line',
      options: [
        'B1  Pôle Metropolitain du Pays de Béarn',
        'B2  Communauté de Communes Pyrénées Haut Garonnaises',
        'B3  Diputación Provincial de Teruel. Área de cooperación Local. Oficina de Programas de la Unión Europea',
        'B4  Agrupamento Europeu de Cooperaçao Territorial do Río Miño',
        'B5  Municipio de Barcelos',
        'B6  Universidad Pública de Navarra. Departamento de Ciencias Humanas y de la Educación',
        'B7  Institut Català de Recerca en Patrimoni Cultural',
        'B8  CIRDOC. Institut Occitan de Cultura',
        'B9  Asociación Ibérica de Municipios Ribereños del Duero',
      ],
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
        primary: '1. DELIMITACIÓN DEL TERRITORIO',
        secondary: 'DÉLIMITATION DU TERRITOIRE / DELIMITAÇÃO DO TERRITÓRIO',
      },
    },
    {
      kind: 'field',
      id: 'delimitacio-territori',
      label:
        'Descripción breve del territorio analizado / Brève description du territoire analysé / Breve descrição do território analisado:',
      variant: 'block',
    },

    // ---------- Secció 2 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '2. RECURSOS PATRIMONIALES IDENTIFICADOS',
        secondary:
          'RESSOURCES PATRIMONIALES IDENTIFIÉES / RECURSOS PATRIMONIAIS IDENTIFICADOS',
      },
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'patrimoni-natural',
          title: {
            primary: 'Patrimonio natural',
            secondary: 'Patrimoine naturel / Património natural',
          },
          columns: [
            {
              key: 'recurso',
              header: { primary: 'Recurso', secondary: 'Ressource / Recurso' },
              widthPct: 28,
            },
            {
              key: 'localizacion',
              header: { primary: 'Localización', secondary: 'Localisation / Localização' },
              widthPct: 27,
            },
            {
              key: 'observaciones',
              header: { primary: 'Observaciones', secondary: 'Observations / Observações' },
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
        {
          id: 'patrimoni-cultural',
          title: {
            primary: 'Patrimonio cultural',
            secondary: 'Patrimoine culturel / Património cultural',
          },
          columns: [
            {
              key: 'recurso',
              header: { primary: 'Recurso', secondary: 'Ressource / Recurso' },
              widthPct: 28,
            },
            {
              key: 'localizacion',
              header: { primary: 'Localización', secondary: 'Localisation / Localização' },
              widthPct: 27,
            },
            {
              key: 'observaciones',
              header: { primary: 'Observaciones', secondary: 'Observations / Observações' },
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
        {
          id: 'patrimoni-memorialistic',
          title: {
            primary: 'Patrimonio memorialístico',
            secondary: 'Patrimoine mémoriel / Património memorial',
          },
          columns: [
            {
              key: 'recurso',
              header: { primary: 'Recurso', secondary: 'Ressource / Recurso' },
              widthPct: 28,
            },
            {
              key: 'localizacion',
              header: { primary: 'Localización', secondary: 'Localisation / Localização' },
              widthPct: 27,
            },
            {
              key: 'observaciones',
              header: { primary: 'Observaciones', secondary: 'Observations / Observações' },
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

    // ---------- Secció 3 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '3. PATRIMONIOS INVISIBILIZADOS O INFRAREPRESENTADOS',
        secondary:
          'PATRIMOINES INVISIBILISÉS OU SOUS-REPRÉSENTÉS / PATRIMÓNIOS INVISIBILIZADOS OU SUB-REPRESENTADOS',
      },
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'patrimonis-invisibilitzats',
          columns: [
            {
              key: 'patrimonio',
              header: {
                primary: 'Patrimonio identificado',
                secondary: 'Patrimoine identifié / Património identificado',
              },
              widthPct: 45,
            },
            {
              key: 'justificacion',
              header: { primary: 'Justificación', secondary: 'Justification / Justificação' },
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
        primary: '4. MAPA DE AGENTES',
        secondary: 'CARTE DES ACTEURS / MAPA DE ATORES',
      },
    },
    {
      kind: 'tableGroup',
      tables: [
        {
          id: 'agents-administracions',
          title: {
            primary: 'Administraciones',
            secondary: 'Administrations / Administrações',
          },
          columns: [
            {
              key: 'organitzacio',
              header: {
                primary: 'Organización/persona',
                secondary: 'Organisation/personne / Organização/pessoa',
              },
              widthPct: 45,
            },
            {
              key: 'paper',
              header: { primary: 'Posible papel', secondary: 'Rôle possible / Possível papel' },
            },
          ],
          initialRows: 2,
        },
        {
          id: 'agents-entitats',
          title: {
            primary: 'Entidades y asociaciones',
            secondary: 'Entités et associations / Entidades e associações',
          },
          columns: [
            {
              key: 'organitzacio',
              header: {
                primary: 'Organización/persona',
                secondary: 'Organisation/personne / Organização/pessoa',
              },
              widthPct: 45,
            },
            {
              key: 'paper',
              header: { primary: 'Posible papel', secondary: 'Rôle possible / Possível papel' },
            },
          ],
          initialRows: 2,
        },
        {
          id: 'agents-culturals',
          title: {
            primary: 'Agentes culturales',
            secondary: 'Acteurs culturels / Atores culturais',
          },
          columns: [
            {
              key: 'organitzacio',
              header: {
                primary: 'Organización/persona',
                secondary: 'Organisation/personne / Organização/pessoa',
              },
              widthPct: 45,
            },
            {
              key: 'paper',
              header: { primary: 'Posible papel', secondary: 'Rôle possible / Possível papel' },
            },
          ],
          initialRows: 2,
        },
        {
          id: 'agents-economics',
          title: {
            primary: 'Agentes económicos',
            secondary: 'Acteurs économiques / Atores económicos',
          },
          columns: [
            {
              key: 'organitzacio',
              header: {
                primary: 'Organización/persona',
                secondary: 'Organisation/personne / Organização/pessoa',
              },
              widthPct: 45,
            },
            {
              key: 'paper',
              header: { primary: 'Posible papel', secondary: 'Rôle possible / Possível papel' },
            },
          ],
          initialRows: 2,
        },
        {
          id: 'agents-altres',
          title: {
            primary: 'Otros agentes relevantes',
            secondary: 'Autres acteurs pertinents / Outros atores relevantes',
          },
          columns: [
            {
              key: 'organitzacio',
              header: {
                primary: 'Organización/persona',
                secondary: 'Organisation/personne / Organização/pessoa',
              },
              widthPct: 45,
            },
            {
              key: 'paper',
              header: { primary: 'Posible papel', secondary: 'Rôle possible / Possível papel' },
            },
          ],
          initialRows: 2,
        },
      ],
    },

    // ---------- Secció 5 ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: '5. PRIMERAS HIPÓTESIS DE PROCESOS TERRITORIALES',
        secondary:
          'PREMIÈRES HYPOTHÈSES DE PROCESSUS TERRITORIAUX / PRIMEIRAS HIPÓTESES DE PROCESSOS TERRITORIAIS',
      },
    },
    {
      kind: 'checklist',
      id: 'hipotesis-territorials',
      columns: 2,
      items: [
        'Movilidad / Mobilité / Mobilidade',
        'Frontera / Frontière / Fronteira',
        'Agua / Eau / Água',
        'Agricultura / Agriculture / Agricultura',
        'Bosque / Forêt / Floresta',
        'Industrialización / Industrialisation / Industrialização',
        'Memoria histórica / Mémoire historique / Memória histórica',
        'Otros / Autres / Outros',
      ],
      observationsLabel: 'Observaciones / Observations / Observações:',
    },

    // ---------- Resultat de la fitxa ----------
    {
      kind: 'heading',
      level: 2,
      title: {
        primary: 'RESULTADO DE LA FICHA',
        secondary: 'RÉSULTAT DE LA FICHE / RESULTADO DA FICHA',
      },
    },
    {
      kind: 'checklist',
      id: 'resultat-fitxa',
      columns: 1,
      items: [
        'Listado preliminar de recursos patrimoniales / Liste préliminaire des ressources patrimoniales / Lista preliminar de recursos patrimoniais',
        'Listado de patrimonios invisibilizados / Liste des patrimoines invisibilisés / Lista de patrimónios invisibilizados',
        'Mapa de agentes / Carte des acteurs / Mapa de atores',
        'Primera identificación de posibles nodos / Première identification de nœuds potentiels / Primeira identificação de possíveis nós',
      ],
    },
  ],
};
