import { SlideContent } from "@/types/slides";

export const slides: SlideContent[] = [
  {
    id: "title",
    title: "Strategische Initiative 2024",
    subtitle: "Digitale Transformation des Kundenerlebnisses",
    callToAction: {
      text: "Executive Briefing",
      subtext: "Vorstandssitzung • 18. März 2024"
    },
    notes:
      "Auf dieser Folie die Bühne setzen: Warum Transformation jetzt? Fokus auf Kundenerlebnis."
  },
  {
    id: "agenda",
    title: "Agenda",
    bullets: [
      { title: "Ausgangslage & Marktumfeld" },
      { title: "Vision & Zielbild 2024–2026" },
      { title: "Transformations-Roadmap" },
      { title: "Investitions- & Ressourcenplan" },
      { title: "Nächste Schritte & Entscheidungen" }
    ],
    notes: "Kurz und prägnant durch die Agenda führen."
  },
  {
    id: "situation",
    title: "Ausgangslage",
    subtitle: "Wo stehen wir heute?",
    columns: [
      {
        heading: "Marktimpulse",
        items: [
          "72 % der Kunden erwarten personalisierte Erlebnisse in Echtzeit",
          "Neue Wettbewerber dringen mit reinen Digitalangeboten in den Markt"
        ]
      },
      {
        heading: "Interne Perspektive",
        items: [
          "Legacy-Systeme erschweren Omnichannel-Journeys",
          "Datensilos verhindern 360°-Sicht auf den Kunden"
        ]
      }
    ],
    notes:
      "Betonen, dass Handlungsdruck extern & intern besteht. Zahlen aus aktuellem Gartner-Report."
  },
  {
    id: "vision",
    title: "Vision 2026",
    subtitle: "Das Zielbild für das Kundenerlebnis",
    bullets: [
      {
        title: "Personalisierung in Echtzeit",
        description: "Intelligente Empfehlungen in allen Kanälen"
      },
      {
        title: "Nahtlose Journeys",
        description: "Durchgängige Prozesse von Erstkontakt bis Loyalität"
      },
      {
        title: "Messbare Exzellenz",
        description:
          "Customer Effort Score < 2,0 und NPS +12 gegenüber Wettbewerb"
      }
    ],
    quote: {
      text: "Wir wollen das intuitivste Kundenerlebnis in unserer Branche liefern.",
      author: "Dr. Eva Schneider",
      role: "Chief Experience Officer"
    }
  },
  {
    id: "metrics",
    title: "Erwarteter Impact",
    subtitle: "Finanzielle & operative Kennzahlen",
    metrics: [
      {
        label: "Rohertrag",
        value: "+ €48 Mio.",
        detail: "p.a. ab 2026 durch Upselling & Retention"
      },
      {
        label: "Servicekosten",
        value: "- 22 %",
        detail: "durch Automatisierung & Self-Service"
      },
      {
        label: "Time-to-Response",
        value: "- 60 %",
        detail: "unter 30 Sekunden in allen digitalen Kanälen"
      }
    ]
  },
  {
    id: "roadmap",
    title: "Transformations-Roadmap",
    subtitle: "Drei Wellen für nachhaltige Wirkung",
    timeline: [
      {
        phase: "Q2–Q3 2024",
        headline: "Fundament",
        description:
          "Datenplattform konsolidieren, Customer-ID vereinheitlichen, Governance etablieren."
      },
      {
        phase: "Q4 2024–Q2 2025",
        headline: "Erlebnis",
        description:
          "Omnichannel-Journeys designen, Personalisierung ausrollen, Service-Automatisierung."
      },
      {
        phase: "Q3 2025–Q4 2026",
        headline: "Skalierung",
        description:
          "KI-basierte Empfehlungen, Voice-of-Customer in Echtzeit, internationale Rollouts."
      }
    ]
  },
  {
    id: "invest",
    title: "Investitions- & Ressourcenplan",
    columns: [
      {
        heading: "Investitionen",
        items: [
          "€18 Mio. CAPEX über 3 Jahre",
          "€6 Mio. OPEX für Change & Enablement"
        ]
      },
      {
        heading: "Ressourcen",
        items: [
          "Transformation Office (8 FTE)",
          "Digitale Produktteams (3 Squads)",
          "Externe Partner für Data & Change"
        ]
      }
    ],
    notes:
      "Highlight: Investitionen werden durch Einsparpotenziale ab Jahr 2 kompensiert."
  },
  {
    id: "next-steps",
    title: "Nächste Schritte",
    bullets: [
      {
        title: "Freigabe Investitionsbudget",
        description: "Vorstandsbeschluss bis 31. März 2024"
      },
      {
        title: "Kick-off Transformation Office",
        description: "Setup & Staffing im April 2024"
      },
      {
        title: "Pilot Journeys starten",
        description: "Digitale Betreuungskette ab Mai 2024"
      }
    ],
    callToAction: {
      text: "Entscheidung heute: Go oder Go-Faster?",
      subtext: "Wir sind bereit für den Start."
    },
    notes: "Klarer Call-to-Action. Sicherheit vermitteln, dass Umsetzung vorbereitet ist."
  }
];
