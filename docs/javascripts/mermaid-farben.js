/**
 * Ergänzt fehlende Farben für Sequenzdiagramme auf der MkDocs-Website.
 *
 * Ursache: Das Material-Theme gibt Mermaid eigene Farben mit. Zwei Elemente
 * trifft es dabei nicht. Sie bleiben schwarz bzw. dunkelgrau und sind im
 * dunklen Design kaum zu sehen:
 *   - Beschriftung der else-Zweige: Die Klasse "sectionTitle" fehlt im Theme.
 *   - Pfeilspitzen: Das Theme sucht die ID "arrowhead", Mermaid stellt ihr
 *     aber die ID des Diagramms voran ("…-arrowhead").
 *
 * Normales CSS (extra_css) hilft nicht, weil Material die Diagramme in einem
 * abgeschotteten Bereich der Seite (Shadow DOM) zeichnet. Deshalb werden die
 * Regeln an das CSS angehängt, das Material beim Start an Mermaid übergibt.
 *
 * Kann entfallen, sobald Material beide Elemente selbst einfärbt.
 */
(() => {
  const SECTION_TITLE_CSS =
    ".sectionTitle,.sectionTitle>tspan{" +
    "fill:var(--md-mermaid-sequence-loop-fg-color);" +
    "font-family:var(--md-mermaid-font-family)}";

  const ARROWHEAD_CSS =
    '[id$="-arrowhead"] path{' +
    "fill:var(--md-mermaid-sequence-message-line-color);" +
    "stroke:none}";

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
          themeCSS: (config.themeCSS ?? "") + SECTION_TITLE_CSS + ARROWHEAD_CSS,
        });
      mermaidApi = api;
    },
  });
})();
