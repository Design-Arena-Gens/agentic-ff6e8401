import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TuneEng - Master English Communication with AI Precision",
  description: "Learn Listening, Reading, and Writing — guided by AI, perfected by practice. Join thousands transforming their English fluency with TuneEng.",
  keywords: ["English learning", "AI English tutor", "fluency", "communication skills", "LSRW", "speaking practice"],
  authors: [{ name: "TuneEng Team" }],
  openGraph: {
    title: "TuneEng - Master English Communication with AI Precision",
    description: "Transform your English fluency with AI-powered personalized learning",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
