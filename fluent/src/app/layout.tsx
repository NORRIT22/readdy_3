import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ExitModal } from "@/components/modals/exitmodal";
import { HeartsModal } from "@/components/modals/heartsmodal";
import { PracticeModal } from "@/components/modals/practicemodal";
import { ThemeProvider } from "@/components/theme-provider";
import { ServiceWorkerRegistration } from "@/components/service-worker-registration";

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
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Readdy",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "var(--brand-violet)",
          colorPrimaryForeground: "#ffffff",
          colorBackground: "var(--card)",
          colorForeground: "var(--foreground)",
          colorInput: "var(--background)",
          colorInputForeground: "var(--foreground)",
          colorMuted: "var(--muted)",
          colorMutedForeground: "var(--muted-foreground)",
          colorBorder: "var(--border)",
          colorNeutral: "var(--muted-foreground)",
          colorRing: "var(--ring)",
          colorModalBackdrop: "rgba(8, 14, 33, 0.62)",
          fontFamily: "var(--font-brand), sans-serif",
          fontFamilyButtons: "var(--font-brand), sans-serif",
          borderRadius: "0.875rem",
        },
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className={`${font.className} ${font.variable} antialiased`}>
          <ThemeProvider>
            <ServiceWorkerRegistration />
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
