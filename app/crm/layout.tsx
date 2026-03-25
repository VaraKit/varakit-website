import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CRM & Lead Management | Close More Leads with AI",
  description: "Organize contacts, track pipelines, and automate follow-ups with an AI-powered CRM. Convert more leads with sequences, scoring, and reminders.",
};

export default function CRMLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
