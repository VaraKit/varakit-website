import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VaraKit Pricing | Simple Plans for AI Website Building",
  description: "Compare VaraKit plans for AI website building and hosting. Start free, upgrade anytime, and get a fast, SEO-ready site with custom domains and SSL.",
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
