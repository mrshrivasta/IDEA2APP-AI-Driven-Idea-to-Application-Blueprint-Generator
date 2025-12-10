import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import { Toaster } from "@/components/ui/sonner";
import { AiChatWidget } from "@/components/ai-chat-widget";
import { Watermark } from "@/components/watermark";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IDEA2APP - Transform Ideas into Implementation-Ready Blueprints",
  description: "AI-powered platform that converts startup and app ideas into complete, professional application blueprints with architecture, database design, APIs, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased pb-10`}
      >
        {children}
        <Toaster />
        <AiChatWidget />
        <Watermark />
        <VisualEditsMessenger />
      </body>
    </html>
  );
}