export type SlideBullet = {
  title: string;
  description?: string;
};

export type SlideMetric = {
  label: string;
  value: string;
  detail?: string;
};

export type SlideTimelineItem = {
  phase: string;
  headline: string;
  description: string;
};

export type SlideColumn = {
  heading: string;
  items: string[];
};

export type SlideContent = {
  id: string;
  title: string;
  subtitle?: string;
  bullets?: SlideBullet[];
  columns?: SlideColumn[];
  metrics?: SlideMetric[];
  timeline?: SlideTimelineItem[];
  quote?: {
    text: string;
    author: string;
    role?: string;
  };
  callToAction?: {
    text: string;
    subtext?: string;
  };
  notes?: string;
};
