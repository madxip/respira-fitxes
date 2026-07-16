import EditableField from './EditableField';
import DateField from './DateField';
import SelectField from './SelectField';
import DataTable from './DataTable';
import Checklist from './Checklist';
import { StorageContext } from './StorageContext';
import type { FitxaContent, Section } from '../content/types';


interface FitxaTemplateProps {
  content: FitxaContent;
}

function renderSection(section: Section, key: number | string) {
  switch (section.kind) {
    case 'heading': {
      if (section.level === 2) {
        return (
          <h2 className="section" key={key}>
            <span>{section.title.primary}</span>
            {section.title.secondary && <span>{section.title.secondary}</span>}
          </h2>
        );
      }
      return (
        <h3 className="subsection" key={key}>
          {section.title.primary}
          {section.title.secondary && <span>{section.title.secondary}</span>}
        </h3>
      );
    }

    case 'field':
      return (
        <div key={section.id}>
          <label className="field-label">{section.label}</label>
          {section.options ? (
            <SelectField options={section.options} storageKeySuffix={`field:${section.id}`} />
          ) : section.variant === 'date' ? (
            <DateField storageKeySuffix={`field:${section.id}`} />
          ) : (
            <EditableField variant={section.variant} storageKeySuffix={`field:${section.id}`} />
          )}
        </div>
      );

    case 'tableGroup':
      return (
        <div key={key}>
          {section.tables.map((table) => (
            <div key={table.id}>
              {table.title && (
                <h3 className="subsection">
                  {table.title.primary} <span>{table.title.secondary}</span>
                </h3>
              )}
              <DataTable id={table.id} columns={table.columns} initialRows={table.initialRows} />
            </div>
          ))}
        </div>
      );

    case 'checklist':
      return (
        <Checklist
          key={section.id}
          id={section.id}
          items={section.items}
          columns={section.columns}
          observationsLabel={section.observationsLabel}
        />
      );

    default:
      return null;
  }
}

/**
 * Component arrel d'una fitxa. La capçalera (logotip oficial) i el peu de
 * pàgina van dins <thead>/<tfoot> d'una única <table> que embolcalla tot
 * el document — és el mecanisme que fa que es repeteixin automàticament a
 * cada pàgina quan s'imprimeix (o es desa com a PDF), sense necessitat de
 * cap llibreria de paginació. Vegeu styles/print.css per a les regles
 * @page / @media print associades.
 *
 * Aquest component NO s'ha de tocar per afegir una fitxa nova: només cal
 * crear un fitxer nou a content/fitxes/ que compleixi FitxaContent.
 */
export default function FitxaTemplate({ content }: FitxaTemplateProps) {
  return (
    <StorageContext.Provider value={content.slug}>
    <table className="doc">
      <thead>
        <tr>
          <td>
            <div className="doc-header">
              {/* Logotip real (mai recrear-lo amb CSS/SVG) — Manual d'Identitat
                  Interreg Sudoe 2021-2027. <img> pla, no next/image: l'optimització
                  automàtica de next/image (srcset, sizes, wrapper) pot interferir
                  amb la mida exacta calculada per a impressió (52,3% de l'àrea
                  imprimible / ~92,7mm en A4). */}
              <img
                className="brand-logo"
                alt="Interreg Sudoe · Co-funded by the European Union · RESPIRA"
                src="/branding/logo-respira.jpg"
              />
            </div>
          </td>
        </tr>
      </thead>

      <tfoot>
        <tr>
          <td>
            <div className="doc-footer">
              <span>RESPIRA — Interreg Sudoe</span>
              <span>{content.fitxaLabel}</span>
            </div>
          </td>
        </tr>
      </tfoot>

      <tbody>
        <tr>
          <td>
            <div className="content">
              <h1 className="doc-title">
                <span>{content.title.primary}</span>
                {content.title.secondary
                  ?.split('\n')
                  .map((line, i) => <span key={i}>{line}</span>)}
              </h1>

              {/* Agrupem cada heading de nivell 2 amb el contingut que el segueix
                  dins un .section-group, de manera que break-inside:avoid evita
                  que quedin tallats entre pàgines a l'hora d'imprimir. */}
              {(() => {
                const groups: Array<{ heading: Section | null; children: Section[] }> = [];
                let current: { heading: Section | null; children: Section[] } = { heading: null, children: [] };

                for (const section of content.sections) {
                  if (section.kind === 'heading' && section.level === 2) {
                    if (current.heading !== null || current.children.length > 0) {
                      groups.push(current);
                    }
                    current = { heading: section, children: [] };
                  } else {
                    current.children.push(section);
                  }
                }
                if (current.heading !== null || current.children.length > 0) {
                  groups.push(current);
                }

                return groups.map((group, gi) => (
                  <div key={gi} className="section-group">
                    {group.heading && renderSection(group.heading, `g${gi}-h`)}
                    {group.children.map((s, si) => renderSection(s, `g${gi}-${si}`))}
                  </div>
                ));
              })()}
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    </StorageContext.Provider>
  );
}
