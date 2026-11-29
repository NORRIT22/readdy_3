import { Loader } from "lucide-react"
import Image from "next/image"
import {
  ClerkLoaded,
  ClerkLoading,
  Show,
  SignInButton,
  UserButton,
} from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export const Header = () => {
  return (
    <div>
      <header className="h-20 w-full px-4">
        <div className="lg:max-w-screen-5xl mx-auto flex items-center justify-between h-full">
          <div className="pt-8 pl-4 pb-7 flex items-center gap-x-3">
            <Image src="/logo.svg" width="50" height="50" alt="Readdy"></Image>
            <h1 className="text-2xl tracking-tighter font-bold text-foreground">Readdy</h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ClerkLoading>
              <Loader className="h-5 w-5 text-[#7657E8] animate-spin" />
            </ClerkLoading>
            <ClerkLoaded>
              <Show when="signed-in">
                <UserButton />
              </Show>
              <Show when="signed-out">
                <SignInButton mode="modal" forceRedirectUrl="/learn">
                  <Button size="lg" variant="ghost" className="text-foreground dark:text-foreground">
                    Login
                  </Button>
                </SignInButton>
              </Show>
            </ClerkLoaded>
          </div>
        </div>
      </header>
    </div>
  )
}
