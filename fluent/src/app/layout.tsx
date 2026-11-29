import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  Show,
  UserButton,
} from "@clerk/nextjs";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ExitModal } from "@/components/modals/exitmodal";
import { HeartsModal } from "@/components/modals/heartsmodal";
import { PracticeModal } from "@/components/modals/practicemodal";

const font = Nunito({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fluent",
  description: "Learn languages the correct way",
};

function AuthControls() {
  return (
    <div className="fixed right-4 top-4 z-[100] flex items-center gap-2 rounded-xl border bg-background/95 p-2 shadow-sm backdrop-blur">
      <Suspense fallback={null}>
        <Show when="signed-out">
          <SignInButton mode="redirect">
            <button className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">
              Sign in
            </button>
          </SignInButton>
          <SignUpButton mode="redirect">
            <button className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
              Sign up
            </button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </Suspense>
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${font.className} antialiased`}>
        <ClerkProvider>
          <AuthControls />
          <Toaster />
          <ExitModal />
          <HeartsModal />
          <PracticeModal />
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
