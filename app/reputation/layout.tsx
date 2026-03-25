import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reputation Management | Reviews & AI Responses",
  description: "Monitor reviews, respond faster with AI, and protect your brand online. Track sentiment, get alerts, and manage reputation from one dashboard.",
};

export default function ReputationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
