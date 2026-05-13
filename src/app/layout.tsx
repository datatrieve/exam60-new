import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mission CS Test Series - India's #1 CS Exam Preparation Platform",
  description:
    "Prepare for CSEET, CS Executive, and CS Professional exams with India's #1 test series. Designed by All India Rankers. Trusted by 20,000+ students. Get detailed evaluations, mentorship, and more.",
  keywords: [
    "CS Test Series",
    "CSEET",
    "CS Executive",
    "CS Professional",
    "Company Secretary",
    "ICSI",
    "CS Exam Preparation",
    "Mock Tests",
    "Mission CS",
  ],
  authors: [{ name: "Mission CS Test Series" }],
  openGraph: {
    title: "Mission CS Test Series - India's #1 CS Exam Preparation",
    description:
      "Comprehensive test series for CSEET, CS Executive, and CS Professional exams by All India Rankers.",
    url: "https://missioncstestseries.com",
    siteName: "Mission CS Test Series",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
