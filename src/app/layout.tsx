import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deepu Kumar — Frontend Engineer",
  description:
    "Frontend Developer with 6+ years of experience building scalable web applications with React.js, Next.js, and TypeScript.",
  keywords: ["Deepu Kumar", "Frontend Developer", "React.js", "Next.js", "TypeScript"],
  authors: [{ name: "Deepu Kumar" }],
  openGraph: {
    title: "Deepu Kumar — Frontend Engineer",
    description: "Frontend Developer specializing in React.js, Next.js & TypeScript.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
