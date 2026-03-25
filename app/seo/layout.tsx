import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Automation | Rank Higher with AI",
  description: "Boost rankings with AI-powered SEO automation—keyword research, on-page optimization, tracking, and insights built to help your business get found.",
};

export default function SEOLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
