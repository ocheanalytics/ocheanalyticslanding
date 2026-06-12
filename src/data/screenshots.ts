export interface ScreenshotItem {
  src: string;
  alt: string;
  label: string;
  objectPosition: string;
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    src: "/screenshots/dashboard.png",
    alt: "Oche Analytics dashboard overview with match count and performance summary",
    label: "Dashboard Overview",
    objectPosition: "center 12%",
  },
  {
    src: "/screenshots/dashboard.png",
    alt: "Oche Analytics key performance metrics including 3-dart average and checkout percentage",
    label: "Performance Metrics",
    objectPosition: "center 8%",
  },
  {
    src: "/screenshots/dashboard.png",
    alt: "Oche Analytics scoring trend chart showing match performance over time",
    label: "Scoring Trends",
    objectPosition: "center 85%",
  },
  {
    src: "/screenshots/dashboard.png",
    alt: "Oche Analytics first 9 average and win rate statistics",
    label: "Match Statistics",
    objectPosition: "75% 12%",
  },
  {
    src: "/screenshots/dashboard.png",
    alt: "Oche Analytics checkout percentage and improvement indicators",
    label: "Checkout Analysis",
    objectPosition: "25% 12%",
  },
  {
    src: "/screenshots/dashboard.png",
    alt: "Oche Analytics performance graph with trend visualisation",
    label: "Progress Tracking",
    objectPosition: "center 70%",
  },
];
