import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Started Free | Create Your Brand Card",
  description: "Start your free trial and create a Brand Card in minutes. Tell us about your business, set your brand details, and launch your online presence fast.",
};

export default function GetStartedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
