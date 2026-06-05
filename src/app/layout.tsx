import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LoadingBar } from "@/components/layout/loading-bar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DevLearn — Web Development from Zero to Production",
    template: "%s | DevLearn",
  },
  description:
    "Learn HTML, CSS, JavaScript, TypeScript, React, and Angular from base to advanced. Interactive examples, quizzes, and hands-on playgrounds for beginners.",
  keywords: ["web development", "HTML", "CSS", "JavaScript", "TypeScript", "React", "Angular", "tutorial"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LoadingBar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
