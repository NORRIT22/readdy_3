import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer uppercase tracking-wide",
  {
    variants: {
      variant: {
        locked: "bg-neutral-200 text-primary-foreground hover:bg-neutral-200/90 border-neutral-400 border-b-4 active:border-b-0",
        default: "bg-[#F4F3F8] text-[#080E21] border-[#7657E8] border-2 border-b-4 active:border-b-2 hover:bg-[#EEEAFE] transition-all duration-100 dark:bg-[#18243A] dark:text-white dark:border-[#493B80] dark:hover:bg-[#222F49]",
        primary: "bg-[#7657E8] text-white hover:bg-[#6547D5] border-[#4F36B0] border-b-4 active:border-b-0 transition-all duration-100",
        primaryOutline: "text-[#7657E8] border border-[#D9D0FF] hover:bg-[#EEEAFE] hover:text-[#4F36B0] transition-all duration-300",
        secondary: "bg-[#7657E8] text-white hover:bg-[#6547D5] border-[#4F36B0] border-b-4 active:border-b-0 transition-all duration-300",
        secondaryOutline: "bg-white text-[#7657E8] border border-[#D9D0FF] hover:bg-[#EEEAFE] transition-all duration-100",
        danger: "bg-[#F44E3F] text-primary-foreground hover:bg-[#F1210E] border-red-900 border-b-4 active:border-b-0 transition-all duration-100",
        dangerOutline: "bg-white text-[#F44E3F] hover:bg-slate-100 transition-all duration-100",
        super: "bg-[#8B80F9] text-primary-foreground hover:bg-[#7063F8] border-violet-900 border-b-4 active:border-b-0 transition-all duration-100",
        superOutline: "bg-white text-[#8B80F9] hover:bg-slate-100 transition-all duration-100",
        ghost: "bg-transparent text-[#080E21] border-transparent border-0 hover:bg-[#EEEAFE] hover:text-[#7657E8] dark:text-white dark:hover:bg-[#2C2454] dark:hover:text-[#E5DDFF]",
        sidebar: "bg-transparent text-muted-foreground border border-transparent hover:bg-accent hover:text-foreground transition-colors duration-200",
        sidebarOutline: "bg-[#EEEAFE] text-[#080E21] border border-[#D9D0FF] shadow-sm dark:bg-[#2C2454] dark:text-[#E5DDFF] dark:border-[#493B80] transition-colors duration-200",
      },
      size: {
        default: "h-11 px-4 py-2 has-[>svg]:px-3",
        sm: "h-9 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-12 px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
        rounded: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
