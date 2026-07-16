// Esquema de contingut per a les fitxes RESPIRA (Interreg Sudoe).
//
// Disseny: cada fitxa nova és només un fitxer com content/fitxes/fitxa-1.ts
// que implementa `FitxaContent`. FitxaTemplate.tsx no s'ha de tocar mai
// per afegir una fitxa nova.
//
// Nota sobre els títols trilingües: `primary` és el text en castellà (negreta,
// mida completa) i `secondary` és la resta d'idiomes ja formatats tal com
// s'han de veure (separats per " / " si van en una sola línia, o amb "\n"
// si han d'anar en línies separades). Es guarda ja resolt perquè el
// component no ha de decidir com combinar idiomes.

export interface Heading {
  primary: string;
  secondary?: string;
}

/** 'date' renderitza un <input type="date"> en lloc d'un camp de text lliure */
export type FieldVariant = 'line' | 'block' | 'date';

export interface FieldSection {
  kind: 'field';
  id: string;
  label: string;
  variant: FieldVariant;
  /** Si s'especifica, el camp es renderitza com a desplegable (<select>) amb aquestes opcions */
  options?: string[];
}

export interface TableColumn {
  key: string;
  header: Heading;
  widthPct?: number;
  /** Si true, la cel·la renderitza un selector d'imatges en lloc d'un camp de text */
  imageUpload?: boolean;
}

export interface DataTableBlock {
  id: string;
  title?: Heading;
  columns: TableColumn[];
  initialRows: number;
}

export interface TableGroupSection {
  kind: 'tableGroup';
  tables: DataTableBlock[];
}

export interface ChecklistSection {
  kind: 'checklist';
  id: string;
  items: string[];
  columns?: 1 | 2;
  observationsLabel?: string;
}

export interface HeadingSection {
  kind: 'heading';
  level: 2 | 3;
  title: Heading;
}

export type Section =
  | HeadingSection
  | FieldSection
  | TableGroupSection
  | ChecklistSection;

export interface FitxaContent {
  slug: string;
  fitxaLabel: string; // p.ex. "Fitxa 1" — surt al peu de pàgina
  title: Heading; // primary = línia ES, secondary = "FR\nPT" (una per línia)
  sections: Section[];
}
