'use client';

import { useTransition, useState } from "react";
import { buildPpt } from "@/lib/buildPpt";
import { SlideContent } from "@/types/slides";
import styles from "./ExportButton.module.css";

type ExportButtonProps = {
  slides: SlideContent[];
};

export const ExportButton = ({ slides }: ExportButtonProps) => {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleExport = () => {
    setStatus("idle");
    startTransition(async () => {
      try {
        await buildPpt(slides);
        setStatus("success");
        setTimeout(() => setStatus("idle"), 4000);
      } catch (error) {
        console.error(error);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    });
  };

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.button}
        onClick={handleExport}
        disabled={isPending}
      >
        {isPending ? "Export läuft..." : "Als PowerPoint exportieren"}
      </button>
      {status === "success" && (
        <span className={styles.success}>Export abgeschlossen ✅</span>
      )}
      {status === "error" && (
        <span className={styles.error}>
          Export fehlgeschlagen. Bitte erneut versuchen.
        </span>
      )}
    </div>
  );
};
