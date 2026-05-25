import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "ContextFlow People", description: "HR document assistant for resumes, job descriptions, policy docs, and performance reviews." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="antialiased">{children}</body></html>);
}
