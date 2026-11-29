import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ExitModal } from "@/components/modals/exitmodal";
import { HeartsModal } from "@/components/modals/heartsmodal";
import { PracticeModal } from "@/components/modals/practicemodal";
import { ThemeProvider } from "@/components/theme-provider";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Readdy — Make every day a step forward.",
    template: "%s | Readdy",
  },
  description: "Build language skills through focused lessons, daily practice, and meaningful progress.",
  applicationName: "Readdy",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${font.className} ${font.variable} antialiased`}>
          <ThemeProvider>
            <Toaster />
            <ExitModal />
            <HeartsModal />
            <PracticeModal />
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
