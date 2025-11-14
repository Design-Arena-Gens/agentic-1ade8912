'use client';

import { SlideContent } from "@/types/slides";
import styles from "./SlideCard.module.css";

type SlideCardProps = {
  slide: SlideContent;
  index: number;
  total: number;
};

export const SlideCard = ({ slide, index, total }: SlideCardProps) => {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.counter}>
            Folie {index + 1} / {total}
          </p>
          <h1 className={styles.title}>{slide.title}</h1>
          {slide.subtitle && <p className={styles.subtitle}>{slide.subtitle}</p>}
        </div>
      </header>

      <section className={styles.content}>
        {slide.bullets && (
          <ul className={styles.bullets}>
            {slide.bullets.map((bullet) => (
              <li key={bullet.title}>
                <span className={styles.bulletTitle}>{bullet.title}</span>
                {bullet.description && (
                  <span className={styles.bulletDescription}>
                    {bullet.description}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}

        {slide.columns && (
          <div className={styles.columns}>
            {slide.columns.map((column) => (
              <div key={column.heading} className={styles.column}>
                <h3>{column.heading}</h3>
                <ul>
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {slide.metrics && (
          <div className={styles.metrics}>
            {slide.metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <p className={styles.metricLabel}>{metric.label}</p>
                <p className={styles.metricValue}>{metric.value}</p>
                {metric.detail && (
                  <p className={styles.metricDetail}>{metric.detail}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {slide.timeline && (
          <div className={styles.timeline}>
            {slide.timeline.map((item) => (
              <div key={item.phase} className={styles.timelineItem}>
                <p className={styles.timelinePhase}>{item.phase}</p>
                <p className={styles.timelineHeadline}>{item.headline}</p>
                <p className={styles.timelineDescription}>{item.description}</p>
              </div>
            ))}
          </div>
        )}

        {slide.quote && (
          <blockquote className={styles.quote}>
            <p>„{slide.quote.text}“</p>
            <footer>
              – {slide.quote.author}
              {slide.quote.role ? `, ${slide.quote.role}` : ""}
            </footer>
          </blockquote>
        )}

        {slide.callToAction && (
          <div className={styles.cta}>
            <span>{slide.callToAction.text}</span>
            {slide.callToAction.subtext && (
              <small>{slide.callToAction.subtext}</small>
            )}
          </div>
        )}
      </section>

      {slide.notes && (
        <footer className={styles.notes}>
          <h4>Presenter Notes</h4>
          <p>{slide.notes}</p>
        </footer>
      )}
    </article>
  );
};
