import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
  default: "bg-gradient-to-r from-[#a855f7] via-[#6366f1] to-[#3b82f6] text-white hover:brightness-105 shadow-[0_8px_30px_rgba(99,102,241,0.12)] dark:shadow-[0_6px_18px_rgba(99,102,241,0.06)]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-indigo-200/40 bg-transparent hover:bg-white/5 hover:border-indigo-300/50",
        secondary:
          "bg-white/80 dark:bg-slate-700 text-slate-900 dark:text-white hover:shadow-sm",
  ghost: "hover:bg-white/5 hover:text-indigo-300",
  link: "text-indigo-600 dark:text-indigo-300 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    (<Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />)
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }
