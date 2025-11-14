'use client';

import type { SlideContent } from "@/types/slides";

type PptModule = typeof import("pptxgenjs");

type PptSlide = {
  addText: (...args: any[]) => void;
  addShape: (...args: any[]) => void;
  addNotes: (notes: string) => void;
};

const TITLE_FONT = { face: "Arial", size: 30, bold: true, color: "20303c" };
const BODY_FONT = { face: "Arial", size: 18, color: "2a2a2a" };

const addBullets = (
  slide: PptSlide,
  bullets: SlideContent["bullets"],
  top: number
) => {
  if (!bullets?.length) return top;
  const lines = bullets.map((item) =>
    item.description ? `${item.title}: ${item.description}` : item.title
  );
  slide.addText(
    lines.map((line) => `• ${line}`).join("\n"),
    {
      x: 0.7,
      y: top,
      w: 9,
      h: 1.2,
      fontFace: BODY_FONT.face,
      fontSize: BODY_FONT.size,
      color: BODY_FONT.color,
      lineSpacingMultiple: 1.2,
      margin: 0.1
    }
  );

  return top + lines.length * 0.45 + 0.4;
};

const addColumns = (
  slide: PptSlide,
  columns: SlideContent["columns"],
  top: number
) => {
  if (!columns?.length) return top;
  const columnWidth = 9 / columns.length - 0.2;
  columns.forEach((column, index) => {
    slide.addText(column.heading, {
      x: 0.7 + index * (columnWidth + 0.2),
      y: top,
      w: columnWidth,
      h: 0.35,
      fontFace: BODY_FONT.face,
      fontSize: 20,
      bold: true,
      color: "0b3a6f"
    });

    slide.addText(column.items.map((item) => `• ${item}`).join("\n"), {
      x: 0.7 + index * (columnWidth + 0.2),
      y: top + 0.45,
      w: columnWidth,
      h: 3,
      fontFace: BODY_FONT.face,
      fontSize: 18,
      color: BODY_FONT.color,
      lineSpacingMultiple: 1.2
    });
  });

  return top + 2.8;
};

const addMetrics = (
  slide: PptSlide,
  metrics: SlideContent["metrics"],
  top: number
) => {
  if (!metrics?.length) return top;
  const columnWidth = 9 / metrics.length - 0.2;
  metrics.forEach((metric, index) => {
    const x = 0.7 + index * (columnWidth + 0.2);
    slide.addShape("rect", {
      x,
      y: top,
      w: columnWidth,
      h: 1.8,
      fill: { color: "0b5ed7" },
      line: { color: "0b5ed7" },
      rectRadius: 12
    });

    slide.addText(metric.label.toUpperCase(), {
      x: x + 0.2,
      y: top + 0.15,
      w: columnWidth - 0.4,
      h: 0.4,
      fontFace: BODY_FONT.face,
      fontSize: 14,
      color: "ffffff",
      bold: true
    });

    slide.addText(metric.value, {
      x: x + 0.2,
      y: top + 0.55,
      w: columnWidth - 0.4,
      h: 0.6,
      fontFace: BODY_FONT.face,
      fontSize: 26,
      color: "ffffff",
      bold: true
    });

    if (metric.detail) {
      slide.addText(metric.detail, {
        x: x + 0.2,
        y: top + 1.2,
        w: columnWidth - 0.4,
        h: 0.5,
        fontFace: BODY_FONT.face,
        fontSize: 14,
        color: "e5f0ff"
      });
    }
  });

  return top + 2.2;
};

const addTimeline = (
  slide: PptSlide,
  timeline: SlideContent["timeline"],
  top: number
) => {
  if (!timeline?.length) return top;
  const width = 9 / timeline.length - 0.2;
  timeline.forEach((item, index) => {
    const x = 0.7 + index * (width + 0.2);
    slide.addShape("rect", {
      x,
      y: top,
      w: width,
      h: 1.8,
      fill: { color: "edf2fb" },
      line: { color: "9bb5e0" },
      rectRadius: 12
    });

    slide.addText(item.phase, {
      x: x + 0.2,
      y: top + 0.2,
      w: width - 0.4,
      fontFace: BODY_FONT.face,
      fontSize: 14,
      color: "0f4571",
      bold: true
    });

    slide.addText(item.headline, {
      x: x + 0.2,
      y: top + 0.6,
      w: width - 0.4,
      fontFace: BODY_FONT.face,
      fontSize: 18,
      color: "0b1f33",
      bold: true
    });

    slide.addText(item.description, {
      x: x + 0.2,
      y: top + 1.05,
      w: width - 0.4,
      fontFace: BODY_FONT.face,
      fontSize: 14,
      color: BODY_FONT.color,
      lineSpacingMultiple: 1.2
    });
  });

  return top + 2.1;
};

const addQuote = (
  slide: PptSlide,
  quote: SlideContent["quote"],
  top: number
) => {
  if (!quote) return top;

  slide.addShape("rect", {
    x: 0.7,
    y: top,
    w: 9,
    h: 1.5,
    fill: { color: "f1f6ff" },
    line: { color: "bfd3f6" },
    rectRadius: 12
  });

  slide.addText(`„${quote.text}“`, {
    x: 0.9,
    y: top + 0.2,
    w: 8.6,
    fontFace: BODY_FONT.face,
    fontSize: 20,
    color: "0f1d2b",
    italic: true
  });

  slide.addText(
    quote.role ? `${quote.author}, ${quote.role}` : quote.author,
    {
      x: 0.9,
      y: top + 1.0,
      w: 8.6,
      fontFace: BODY_FONT.face,
      fontSize: 14,
      color: "516d8f",
      bold: true
    }
  );

  return top + 1.8;
};

const addCallToAction = (
  slide: PptSlide,
  cta: SlideContent["callToAction"],
  top: number
) => {
  if (!cta) return top;
  slide.addShape("rect", {
    x: 0.7,
    y: top,
    w: 9,
    h: 1.0,
    fill: { color: "0b5ed7" },
    line: { color: "0b5ed7" },
    rectRadius: 14
  });

  slide.addText(cta.text, {
    x: 0.9,
    y: top + 0.2,
    w: 8.6,
    fontFace: BODY_FONT.face,
    fontSize: 22,
    color: "ffffff",
    bold: true
  });

  if (cta.subtext) {
    slide.addText(cta.subtext, {
      x: 0.9,
      y: top + 0.6,
      w: 8.6,
      fontFace: BODY_FONT.face,
      fontSize: 16,
      color: "e6f1ff"
    });
  }

  return top + 1.3;
};

export const buildPpt = async (deck: SlideContent[]) => {
  const pptxModule: PptModule = await import("pptxgenjs");
  const pptx = new pptxModule.default();
  pptx.layout = "LAYOUT_16x9";
  pptx.author = "Strategie-Team";
  pptx.subject = "Strategische Initiative 2024";
  pptx.title = "Digitale Transformation – Executive Briefing";

  deck.forEach((slideContent) => {
    const slide = pptx.addSlide();
    slide.addText(slideContent.title, {
      x: 0.7,
      y: 0.6,
      w: 9,
      h: 0.6,
      fontFace: TITLE_FONT.face,
      fontSize: TITLE_FONT.size,
      color: TITLE_FONT.color,
      bold: true
    });

    let cursor = 1.3;

    if (slideContent.subtitle) {
      slide.addText(slideContent.subtitle, {
        x: 0.7,
        y: cursor,
        w: 9,
        h: 0.4,
        fontFace: BODY_FONT.face,
        fontSize: 20,
        color: "506070"
      });
      cursor += 0.5;
    }

    cursor = addBullets(slide, slideContent.bullets, cursor);
    cursor = addColumns(slide, slideContent.columns, cursor);
    cursor = addMetrics(slide, slideContent.metrics, cursor);
    cursor = addTimeline(slide, slideContent.timeline, cursor);
    cursor = addQuote(slide, slideContent.quote, cursor);
    cursor = addCallToAction(slide, slideContent.callToAction, cursor);

    if (slideContent.notes) {
      slide.addNotes(slideContent.notes);
    }
  });

  await pptx.writeFile({
    fileName: "Strategische-Initiative-2024.pptx"
  });
};
