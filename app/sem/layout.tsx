import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEM & Ads Optimization | Smarter Campaigns with AI",
  description: "Manage and optimize paid ads with AI—campaign setup, testing, budget optimization, and performance tracking to improve ROI across platforms.",
};

export default function SEMLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
