// The snippet catalog for this site — hand-maintained, edit-in-one-place.
//
// This is website CURATION, not generator content: it declares which generator
// templates become pages and how they're presented. The actual LaTeX source
// (the <stem>.{preamble,example}.<lang>.tex templates) lives in the
// generator-latex-template submodule; this file just points at it and adds
// presentation metadata. Editing it is a single commit here — no submodule bump.
//
// PACKAGE-CENTRIC: one entry = one CTAN package = one page. Pages are grouped
// into feature categories (e.g. "Source Code" → minted, listings). Several
// packages can share one template *stem* (the source under
// generator-latex-template/generators/app/templates/<stem>.preamble|example.<lang>.tex)
// but render under a different generator config — that's how "Source Code"
// splits into minted vs listings (the `listings` switch) and "Comments & TODOs"
// into todonotes vs pdfcomment (the `todo` switch).
//
// scripts/build-snippets.mjs resolves the templates with the canonical IEEE
// config + this entry's `config` override, renders each example fragment to SVG,
// and uses the metadata here for the page title, category, CTAN badge and
// description.
//
// Bilingual: the site builds an English and a German locale. German pages use
// the <stem>.{example,preamble}.de.tex source where it exists (else English),
// the German category label from `categoryLabels.de`, and the entry's
// `de.description`.
//
// Shape per entry (key = page slug, normally the package name):
//   category    — feature group the page is filed under (see `categories` below)
//   stem        — template stem providing the preamble + example source
//   title       — page heading (defaults to the key, i.e. the package name)
//   ctan        — CTAN package id(s); link(s) to https://ctan.org/pkg/<id>.
//                 First is primary. Omit/empty for plain-LaTeX snippets.
//   description — one-sentence summary of what the package does (English)
//   config      — optional generator switch overrides that make THIS package the
//                 active one (e.g. { listings: "listings" }, { todo: "pdfcomment" })
//   preamble    — \usepackage line of a package without a template of its own; replaces
//                 stem. Needs `compare`, which checks it against the generated preamble
//   start       — with preamble: setup the package needs right after \begin{document}
//   de          — German overrides: { description }
//   companion   — optional verified cross-reference to "The LaTeX Companion"
//   compare     — Bad/Good card: comparisons/<slug>.tex is compiled without and
//                 with the package's preamble snippet; { problem, solution }
//                 are the one-liners under the red and the green rendering.
//                 With page: { width, height } it is set on small pages (for
//                 effects at a page break) and each page is shown.
//   gadr        — decision record in gadr-latex-packages (file name without .md);
//                 shown as a "GADR" badge linking to it
//   mwe         — for a package the generator does not provide: an MWE in the
//                 gadr-latex-packages submodule (e.g. "change-tracking/changes.tex"),
//                 compiled as is; replaces stem/config; gadr defaults to its directory
//
// This is a seed batch. Grow as we go.

// Category display order in the sidebar.
export const categories = [
  "Source Code",
  "Comments & TODOs",
  "Cross-References",
  "Numbers & Units",
  "Quotations",
  "Lists",
  "Tables",
  "Notes",
  "Typography",
  "Glossaries",
  "More Hints",
];

// German labels for the categories above (sidebar group titles in the de locale).
export const categoryLabels = {
  de: {
    "Source Code": "Quelltext",
    "Comments & TODOs": "Kommentare & TODOs",
    "Cross-References": "Querverweise",
    "Numbers & Units": "Zahlen & Einheiten",
    Quotations: "Anführungszeichen",
    Lists: "Listen",
    Tables: "Tabellen",
    Notes: "Notizen",
    Typography: "Typografie",
    Glossaries: "Glossare",
    "More Hints": "Weitere Hinweise",
  },
};

export const snippets = {
  minted: {
    gadr: "source-code-listings",
    category: "Source Code",
    stem: "minted",
    ctan: ["minted"],
    description:
      "Source-code listings with Pygments-powered syntax highlighting (requires shell-escape and Python).",
    config: { listings: "minted" },
    de: {
      description:
        "Quelltext-Listings mit Pygments-basierter Syntaxhervorhebung (benötigt shell-escape und Python).",
    },
  },
  listings: {
    gadr: "source-code-listings",
    category: "Source Code",
    stem: "listings",
    ctan: ["listings"],
    description:
      "Source-code listings typeset entirely in LaTeX — no external tools required.",
    config: { listings: "listings" },
    de: {
      description:
        "Quelltext-Listings, vollständig in LaTeX gesetzt – ohne externe Werkzeuge.",
    },
  },
  todonotes: {
    gadr: "todo-package",
    category: "Comments & TODOs",
    stem: "todos",
    ctan: ["todonotes"],
    description:
      "Inline and margin TODO notes (\\todo, \\todofix, \\missingfigure) for marking work in progress.",
    config: { todo: "todonotes" },
    de: {
      description:
        "Inline- und Randnotizen für TODOs (\\todo, \\todofix, \\missingfigure), um offene Aufgaben zu markieren.",
    },
  },
  pdfcomment: {
    gadr: "todo-package",
    category: "Comments & TODOs",
    stem: "todos",
    ctan: ["pdfcomment"],
    description:
      "TODOs and review comments as PDF annotations and highlighted text (\\textcomment, \\sidecomment, \\change).",
    config: { todo: "pdfcomment" },
    de: {
      description:
        "TODOs und Review-Kommentare als PDF-Anmerkungen und hervorgehobener Text (\\textcomment, \\sidecomment, \\change).",
    },
  },
  changes: {
    category: "Comments & TODOs",
    mwe: "change-tracking/changes.tex",
    ctan: ["changes"],
    description:
      "Additions, deletions, and comments marked per author.",
    de: {
      description:
        "Ergänzungen, Streichungen und Kommentare je Autor markiert.",
    },
  },
  "zref-clever": {
    gadr: "cross-references",
    category: "Cross-References",
    stem: "zref-clever",
    ctan: ["zref-clever"],
    description:
      "Cross-references that prepend the right label (Figure, Section, …) automatically and merge ranges — compatible with tagged (accessible) PDFs.",
    config: { crossref: "zref-clever" },
    de: {
      description:
        "Querverweise, die automatisch die richtige Bezeichnung (Abbildung, Abschnitt, …) voranstellen und Bereiche zusammenfassen – kompatibel mit getaggten (barrierefreien) PDFs.",
    },
  },
  cleveref: {
    gadr: "cross-references",
    category: "Cross-References",
    stem: "cleveref",
    ctan: ["cleveref"],
    description:
      ":::warning[Outdated]\n\ncleveref is only partially compatible with tagged (accessible) PDFs. Use its successor [zref-clever](zref-clever) for new documents.\n\n:::\n\nCross-references that prepend the right label (Figure, Section, …) automatically and merge ranges.",
    config: { crossref: "cleveref" },
    de: {
      description:
        ":::warning[Veraltet]\n\ncleveref ist nur teilweise mit getaggten (barrierefreien) PDFs kompatibel. Für neue Dokumente den Nachfolger [zref-clever](zref-clever) verwenden.\n\n:::\n\nQuerverweise, die automatisch die richtige Bezeichnung (Abbildung, Abschnitt, …) voranstellen und Bereiche zusammenfassen.",
    },
  },
  siunitx: {
    gadr: "numbers-and-units",
    category: "Numbers & Units",
    stem: "siunitx",
    ctan: ["siunitx"],
    description:
      "Typeset physical quantities, SI units and well-formatted numbers with automatic digit grouping.",
    de: {
      description:
        "Physikalische Größen, SI-Einheiten und gut formatierte Zahlen mit automatischer Zifferngruppierung setzen.",
    },
  },
  csquotes: {
    gadr: "quotation-marks",
    category: "Quotations",
    stem: "csquotes",
    ctan: ["csquotes"],
    description:
      "Context-sensitive, language-aware quotation marks via \\enquote instead of hard-coded glyphs.",
    de: {
      description:
        "Kontextsensitive, sprachabhängige Anführungszeichen über \\enquote statt fest kodierter Zeichen.",
    },
  },
  outerquote: {
    gadr: "quotation-marks",
    category: "Quotations",
    stem: "csquotes",
    title: "Plain “quotes”",
    ctan: ["csquotes"],
    description:
      'Plain double quotes ("text") become proper, language-aware quotation marks via csquotes\' \\MakeOuterQuote.',
    config: { tweakouterquote: "outerquote" },
    de: {
      description:
        'Einfache doppelte Anführungszeichen ("Text") werden über \\MakeOuterQuote von csquotes zu korrekten, sprachabhängigen Anführungszeichen.',
    },
  },
  paralist: {
    gadr: "inline-and-compact-lists",
    category: "Lists",
    stem: "paralist",
    ctan: ["paralist"],
    description:
      "Compact and inline list variants (compactitem, inparaenum, …) beyond the standard environments.",
    de: {
      description:
        "Kompakte und Inline-Listenvarianten (compactitem, inparaenum, …) über die Standardumgebungen hinaus.",
    },
  },
  diagbox: {
    gadr: "diagonal-table-cells",
    category: "Tables",
    stem: "diagbox",
    ctan: ["diagbox"],
    description:
      "Diagonally divided table cells for labelling both a row and a column header at once.",
    de: {
      description:
        "Diagonal geteilte Tabellenzellen, um zugleich eine Zeilen- und eine Spaltenüberschrift zu beschriften.",
    },
  },
  mindflow: {
    gadr: "margin-notes",
    category: "Notes",
    stem: "mindflow",
    ctan: ["mindflow"],
    description:
      "Margin notes and annotations kept visually separate from the running text.",
    de: {
      description:
        "Randnotizen und Anmerkungen, optisch vom laufenden Text getrennt.",
    },
  },
  textcmds: {
    gadr: "quotation-marks",
    category: "Quotations",
    stem: "textcmds",
    ctan: ["textcmds"],
    description:
      "Quotation marks and text commands via \\qq, an alternative to csquotes.",
    config: { enquotes: "textcmds" },
    de: {
      description:
        "Anführungszeichen und Textbefehle über \\qq, eine Alternative zu csquotes.",
    },
  },
  booktabs: {
    gadr: "table-rules",
    category: "Tables",
    stem: "tables", // example lives in tables.example.*.tex
    preambleStem: "booktabs", // but the package preamble is booktabs.preamble.*
    ctan: ["booktabs"],
    description:
      "Professional table rules (\\toprule, \\midrule, \\bottomrule) for clean, readable tables.",
    de: {
      description:
        "Professionelle Tabellenlinien (\\toprule, \\midrule, \\bottomrule) für saubere, gut lesbare Tabellen.",
    },
  },
  tabularray: {
    gadr: "table-layout",
    category: "Tables",
    stem: "tabularray",
    ctan: ["tabularray"],
    // The example is part of the theses' LaTeX hints.
    config: { documentclass: "scientific-thesis" },
    description:
      "Tables whose layout (columns, header rows, cells spanning rows or columns, row colors) is set once in front of the content.",
    de: {
      description:
        "Tabellen, deren Layout (Spalten, Kopfzeilen, Zellen über mehrere Zeilen oder Spalten, Zeilenfarben) einmal vor dem Inhalt festgelegt wird.",
    },
  },
  // Typography: load these and the text just looks right. Preamble-only pages
  // (no example) — these packages act on page breaks and spacing, which a
  // cropped snippet cannot show.
  microtype: {
    gadr: "overfull-lines",
    category: "Typography",
    stem: "microtype",
    ctan: ["microtype"],
    description:
      "Character protrusion and font expansion: even text colour, fewer hyphenations — the single biggest typographic upgrade.",
    compare: {
      width: "6cm",
      problem:
        "Narrow justified lines get wide gaps between words and many hyphenations, and punctuation at the line end makes the right margin look uneven.",
      solution:
        "Letters are expanded slightly and punctuation hangs into the margin: no hyphenation is needed here, and the spacing is even.",
    },
    de: {
      description:
        "Optischer Randausgleich und Fontexpansion: gleichmäßiger Grauwert, weniger Trennungen – die größte typografische Verbesserung durch ein einzelnes Paket.",
      compare: {
        problem:
          "Schmale Blocksatzzeilen bekommen weite Wortabstände und viele Trennungen, und Satzzeichen am Zeilenende lassen den rechten Rand unruhig wirken.",
        solution:
          "Die Buchstaben werden leicht gedehnt und Satzzeichen ragen in den Rand: Hier ist keine Trennung nötig, und die Abstände sind gleichmäßig.",
      },
    },
  },
  "widows-orphans": {
    gadr: "widows-and-orphans",
    category: "Typography",
    stem: "nowidow",
    title: "Widows & orphans",
    ctan: ["lua-widow-control", "nowidow"],
    description:
      "No lone paragraph line at the top or bottom of a page. LuaLaTeX: lua-widow-control lengthens or shortens the paragraph by one line instead of leaving an empty line; pdfLaTeX: nowidow.",
    compare: {
      page: { width: "6.5cm", height: "5.4cm" },
      problem:
        "The last line of the middle paragraph stands alone at the top of the next page (a widow).",
      solution:
        "lua-widow-control sets the first paragraph one line longer, so two lines move to the next page and both pages stay full.",
    },
    de: {
      description:
        "Keine Hurenkinder und Schusterjungen (einzelne Absatzzeilen am Seitenanfang oder -ende). LuaLaTeX: lua-widow-control verlängert oder verkürzt den Absatz um eine Zeile statt eine Leerzeile zu lassen; pdfLaTeX: nowidow.",
      compare: {
        problem:
          "Die letzte Zeile des mittleren Absatzes steht allein oben auf der nächsten Seite (ein Hurenkind).",
        solution:
          "lua-widow-control setzt den ersten Absatz eine Zeile länger, sodass zwei Zeilen auf die nächste Seite wandern und beide Seiten voll bleiben.",
      },
    },
  },
  impnattypo: {
    gadr: "short-last-lines",
    category: "Typography",
    stem: "impnattypo",
    ctan: ["impnattypo"],
    description:
      "No lone short word as the last line of a paragraph (LuaLaTeX only — the pdfTeX fallback loosens word spacing everywhere).",
    compare: {
      problem:
        "The last line holds a single short word, and the next paragraph's indent starts below empty space.",
      solution:
        "The line breaks of the paragraph are adjusted so the last line carries at least two words.",
    },
    de: {
      description:
        "Kein einzelnes kurzes Wort als letzte Absatzzeile (nur LuaLaTeX – der pdfTeX-Fallback lockert den Wortabstand überall).",
      compare: {
        problem:
          "Die letzte Zeile enthält nur ein kurzes Wort, und der Einzug des nächsten Absatzes beginnt unter leerem Raum.",
        solution:
          "Die Zeilenumbrüche des Absatzes werden so angepasst, dass die letzte Zeile mindestens zwei Wörter trägt.",
      },
    },
  },
  xurl: {
    gadr: "url-line-breaks",
    category: "Typography",
    stem: "url",
    ctan: ["xurl", "url"],
    description:
      "Long URLs may break after any character (and at hyphens), so they no longer run into the margin.",
    compare: {
      problem:
        "The URL may break only after a slash or a hyphen, so the line before it stays half empty or the URL runs into the margin.",
      solution:
        "The URL breaks wherever the line ends and stays inside the text block.",
    },
    de: {
      description:
        "Lange URLs dürfen nach jedem Zeichen (und an Bindestrichen) umbrechen und ragen nicht mehr in den Rand.",
      compare: {
        problem:
          "Die URL darf nur nach einem Schrägstrich oder Bindestrich umbrechen, sodass die Zeile davor halb leer bleibt oder die URL in den Rand ragt.",
        solution:
          "Die URL bricht dort um, wo die Zeile endet, und bleibt im Satzspiegel.",
      },
    },
  },
  selnolig: {
    gadr: "ligatures",
    category: "Typography",
    ctan: ["selnolig"],
    preamble: "\\usepackage[english]{selnolig}",
    description:
      "No ligatures across the parts of a compound word in English texts (LuaLaTeX only). For German texts, use [autotype](autotype).",
    compare: {
      width: "4.5cm",
      problem:
        "TeX joins “fl” and “ff” everywhere, also where two parts of a word meet: off·line, shelf·ful, self·less.",
      solution:
        "The letters stay apart where the parts of a word meet; correct ligatures, as in “flower” and “office”, are kept.",
    },
    de: {
      description:
        "Keine Ligaturen über Wortfugen hinweg in englischen Texten (nur LuaLaTeX). Für deutsche Texte siehe [autotype](autotype).",
      compare: {
        problem:
          "TeX verbindet „fl“ und „ff“ überall, auch dort, wo zwei Wortteile aufeinandertreffen: off·line, shelf·ful, self·less.",
        solution:
          "An der Wortfuge bleiben die Buchstaben getrennt; richtige Ligaturen wie in „flower“ und „office“ bleiben erhalten.",
      },
    },
  },
  autotype: {
    gadr: "ligatures",
    category: "Typography",
    ctan: ["autotype"],
    // The templates load autotype in German documents only.
    config: { lang: "de", language: "de" },
    preamble: "\\usepackage{autotype}",
    start: "\\autotypelangoptions{ngerman}{ligatures=selective}",
    description:
      "No ligatures across the parts of a compound word in German texts (LuaLaTeX only). For English texts, use [selnolig](selnolig).",
    compare: {
      width: "4.5cm",
      problem:
        "TeX joins “fl” and “fi” everywhere, also where two parts of a word meet: Auf·lage, Schilf·insel, Kauf·leute.",
      solution:
        "The letters stay apart where the parts of a word meet; correct ligatures, as in “Flasche” and “Grafik”, are kept.",
    },
    de: {
      description:
        "Keine Ligaturen über Wortfugen hinweg in deutschen Texten (nur LuaLaTeX). Für englische Texte siehe [selnolig](selnolig).",
      compare: {
        problem:
          "TeX verbindet „fl“ und „fi“ überall, auch dort, wo zwei Wortteile aufeinandertreffen: Auf·lage, Schilf·insel, Kauf·leute.",
        solution:
          "An der Wortfuge bleiben die Buchstaben getrennt; richtige Ligaturen wie in „Flasche“ und „Grafik“ bleiben erhalten.",
      },
    },
  },
  paragraphs: {
    category: "More Hints",
    stem: "paragraphs",
    title: "Paragraphs",
    ctan: [],
    description:
      "How LaTeX handles lines and paragraphs — one sentence per line, paragraphs via blank lines.",
    de: {
      description:
        "Wie LaTeX Zeilen und Absätze behandelt – eine Zeile pro Satz, Absätze durch Leerzeilen.",
    },
  },
  hyphenation: {
    gadr: "hyphenation",
    category: "More Hints",
    stem: "hyphenation",
    title: "Hyphenation",
    ctan: [],
    description:
      "Control word hyphenation: manual break points and hyphenation exceptions, aided by microtype.",
    de: {
      description:
        "Worttrennung steuern: manuelle Trennstellen und Trennausnahmen, unterstützt durch microtype.",
    },
  },
  abbreviations: {
    gadr: "acronyms-and-glossaries",
    category: "Glossaries",
    stem: "abbreviations",
    title: "Abbreviations",
    ctan: ["glossaries-extra"],
    // Needs a thesis class — abbreviations are a thesis-only feature.
    config: { documentclass: "scientific-thesis" },
    // Also show the \newabbreviation definitions (abbreviations.<lang>.tex) in a
    // "Definitions" tab, so the \gls{...} keys in the example are explained.
    defs: "abbreviations",
    description:
      "Acronyms via \\gls: the long form on first use, the short form afterwards, plus an auto-built list.",
    de: {
      description:
        "Akronyme über \\gls: beim ersten Gebrauch die Langform, danach die Kurzform, mit automatisch erzeugtem Verzeichnis.",
    },
  },
};
