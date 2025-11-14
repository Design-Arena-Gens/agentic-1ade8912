'use client';

import styles from "./SlideControls.module.css";

type SlideControlsProps = {
  current: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
};

export const SlideControls = ({
  current,
  total,
  onPrevious,
  onNext
}: SlideControlsProps) => {
  return (
    <div className={styles.controls}>
      <button
        type="button"
        className={styles.navButton}
        onClick={onPrevious}
        disabled={current === 0}
      >
        ← Zurück
      </button>
      <div className={styles.status}>
        <span>Slide {current + 1}</span>
        <span>von {total}</span>
      </div>
      <button
        type="button"
        className={styles.navButton}
        onClick={onNext}
        disabled={current === total - 1}
      >
        Weiter →
      </button>
    </div>
  );
};
