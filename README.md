# RESPIRA — Fitxes (Next.js 14)

Migració a Next.js del prototip `fitxa1-demo.html`, mantenint exactament el
mateix comportament d'impressió i la mateixa identitat visual (Manual
d'Identitat Visual Interreg Sudoe 2021-2027).

## Posada en marxa

```bash
npm install
npm run dev
```

Obre http://localhost:3000/fitxes/fitxa-1

## Com afegir una fitxa nova

**No cal tocar cap component.** Només:

1. Crea `content/fitxes/fitxa-2.ts` seguint el mateix patró que
   `content/fitxes/fitxa-1.ts` (implementa la interfície `FitxaContent`
   de `content/types.ts`).
2. Registra-la a `content/registry.ts`:
   ```ts
   import { fitxa2 } from './fitxes/fitxa-2';
   export const fitxes: Record<string, FitxaContent> = {
     [fitxa1.slug]: fitxa1,
     [fitxa2.slug]: fitxa2,
   };
   ```
3. Ja és accessible a `/fitxes/fitxa-2` i apareix automàticament a la
   pàgina d'inici.

## Punts que cal respectar (verificats i validats)

- **El logotip mai es recrea.** És el fitxer real a
  `public/branding/logo-respira.jpg`, mostrat amb un `<img>` pla (no
  `next/image`, que podria interferir amb la mida exacta d'impressió).
- **`EditableField.tsx` és deliberadament no controlat** (contentEditable
  + `ref`, sense `useState` per al contingut). És l'única manera d'evitar
  el bug clàssic de "el cursor salta a l'inici" quan es combina
  contentEditable amb React. Si en el futur cal llegir el contingut (per
  desar-lo a una API, per exemple), llegeix `ref.current.innerText`
  puntualment — mai guardis cada tecla a l'state.
- **`styles/print.css`** conté els valors exactes calculats i verificats
  contra impressió real (Chrome, Skia/PDF): marge de pàgina 16,4mm,
  logotip al 52,3% de l'àrea imprimible. No són valors arbitraris —
  veure els comentaris dins el fitxer per als càlculs.
- **Sense llibreries de PDF** (jsPDF, react-pdf, Paged.js...) — la
  impressió nativa (`window.print()`) amb `@page`/`@media print` ja
  funciona i està validada.

## Verificació manual abans de donar per bo un canvi

```bash
npm run build && npm run start
```

Obre `/fitxes/fitxa-1`, Ctrl+P (Chrome) → comprova que:
- el logotip surt a ~44% de l'amplada de pàgina, tocant el marge superior-esquerre
- la capçalera i el peu apareixen a totes les pàgines
- els camps de text creixen sense scroll intern
- els botons "Afegir/Treure fila" i la barra d'eines no surten a l'imprès
