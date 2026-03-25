import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Web Builder | Create a Website in Minutes",
  description: "Chat with VaraKit's AI to generate a stunning, mobile-ready website in minutes—then point, edit, and launch with SEO-friendly pages built in.",
};

export default function AIWebBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
