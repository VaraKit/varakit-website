import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Social Media Management | AI Content & Scheduling",
  description: "Automate your social media with AI-generated posts, captions, and scheduling. Keep a consistent content calendar and track performance in one place.",
};

export default function SocialMediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
