/* ==========================================================================
   src/data/index.ts — Typed Data Layer Entry Point & Document Metadata Bridge
   Exposes REPORT_DATA and UI_STRINGS to the static runtime modules without
   requiring any changes to the Vite build configuration or routing setup.
   ========================================================================== */

import { REPORT_DATA } from './reportData';
import { UI_STRINGS } from './uiStrings';

export { REPORT_DATA, UI_STRINGS };
export type * from './reportSchema';

function syncDocumentMetadata(): void {
  const { pageTitle, metaDescription } = REPORT_DATA.documentMeta;
  document.title = pageTitle;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', metaDescription);

  const ogTitleEl = document.querySelector('meta[property="og:title"]');
  if (ogTitleEl) ogTitleEl.setAttribute('content', pageTitle);

  const ogDescEl = document.querySelector('meta[property="og:description"]');
  if (ogDescEl) ogDescEl.setAttribute('content', metaDescription);
}

if (typeof window !== 'undefined') {
  window.REPORT_DATA = REPORT_DATA;
  window.UI_STRINGS = UI_STRINGS;
  syncDocumentMetadata();
  window.dispatchEvent(new CustomEvent('dossier:data-ready'));
}
