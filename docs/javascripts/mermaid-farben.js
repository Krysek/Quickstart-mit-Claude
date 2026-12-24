/**
 * Ergänzt eine Farbe für Mermaid-Diagramme auf der MkDocs-Website.
 *
 * Ursache: Das Material-Theme gibt Mermaid eigene Farben mit, lässt aber die
 * Klasse "sectionTitle" aus (Beschriftung der else-Zweige in
 * Sequenzdiagrammen). Sie bleibt schwarz und ist im dunklen Design kaum lesbar.
 *
 * Normales CSS (extra_css) hilft nicht, weil Material die Diagramme in einem
 * abgeschotteten Bereich der Seite (Shadow DOM) zeichnet. Deshalb wird die
 * Regel an das CSS angehängt, das Material beim Start an Mermaid übergibt.
 *
 * Kann entfallen, sobald Material "sectionTitle" selbst einfärbt.
 */
(() => {
  const SECTION_TITLE_CSS =
    ".sectionTitle,.sectionTitle>tspan{" +
    "fill:var(--md-mermaid-sequence-loop-fg-color);" +
    "font-family:var(--md-mermaid-font-family)}";

  let mermaidApi;

  // Material lädt Mermaid erst, wenn eine Seite Diagramme enthält. Der Setter
  // läuft in dem Moment, in dem Mermaid sich als window.mermaid einträgt.
  Object.defineProperty(window, "mermaid", {
    configurable: true,
    get: () => mermaidApi,
    set: (api) => {
      const initialize = api.initialize;
      api.initialize = (config) =>
        initialize({
          ...config,
          themeCSS: (config.themeCSS ?? "") + SECTION_TITLE_CSS,
        });
      mermaidApi = api;
    },
  });
})();
