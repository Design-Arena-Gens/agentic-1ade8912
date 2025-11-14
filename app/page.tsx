'use client';

import { useCallback, useEffect, useMemo, useState } from "react";
import { slides as deck } from "@/data/slides";
import { SlideCard } from "@/components/SlideCard";
import { SlideControls } from "@/components/SlideControls";
import { ExportButton } from "@/components/ExportButton";
import styles from "./page.module.css";

export default function Home() {
  const slides = useMemo(() => deck, []);
  const [current, setCurrent] = useState(0);

  const goPrevious = useCallback(
    () => setCurrent((prev) => Math.max(prev - 1, 0)),
    []
  );
  const goNext = useCallback(
    () => setCurrent((prev) => Math.min(prev + 1, slides.length - 1)),
    [slides.length]
  );

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        goPrevious();
      }
      if (event.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrevious]);

  return (
    <main className={styles.main}>
      <SlideCard slide={slides[current]} index={current} total={slides.length} />
      <div className={styles.hints}>
        <span>Nutze ← → oder die Buttons, um durch die Slides zu navigieren.</span>
      </div>
      <SlideControls
        current={current}
        total={slides.length}
        onPrevious={goPrevious}
        onNext={goNext}
      />
      <ExportButton slides={slides} />
    </main>
  );
}
