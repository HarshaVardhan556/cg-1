import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "btn-ripple inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-95",
  {
    variants: {
      variant: {
        primary: "bg-luminous-emerald text-midnight-navy hover:bg-emerald-400 shadow-[0_12px_24px_rgba(16,185,129,0.35)] font-display font-black uppercase tracking-[0.15em]",
        secondary: "bg-midnight-navy text-[#F8FAFB] border border-luminous-emerald/30 hover:border-luminous-emerald/60 hover:bg-[#13203A] shadow-[0_10px_22px_rgba(1,13,38,0.35)] font-display font-black uppercase tracking-[0.15em]",
        tertiary: "bg-transparent text-[#F8FAFB] border border-white/15 hover:bg-white/5 hover:border-white/30 font-mono font-semibold uppercase tracking-[0.15em]",
        default: "bg-luminous-emerald text-midnight-navy hover:bg-emerald-400 shadow-lg shadow-luminous-emerald/20 font-display font-black uppercase tracking-widest",
        destructive: "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20",
        outline: "border border-white/10 bg-transparent text-iridescent-pearl/80 hover:bg-white/5 hover:border-luminous-emerald/40 hover:text-white",
        accent: "bg-warm-gold text-midnight-navy hover:bg-gold-400 shadow-lg shadow-warm-gold/20 font-display font-black uppercase tracking-widest",
        ghost: "text-soft-slate hover:text-white hover:bg-white/5",
        link: "text-luminous-emerald underline-offset-4 hover:underline",
        cognera: "relative overflow-hidden bg-gradient-to-r from-luminous-emerald to-emerald-600 text-midnight-navy font-display font-black uppercase tracking-widest hover:shadow-brand-glow transition-all",
        premium: "relative overflow-hidden bg-midnight-navy text-white border border-luminous-emerald/30 font-display font-black uppercase tracking-widest hover:border-luminous-emerald/60",
      },
      size: {
        default: "h-12 px-8 py-2",
        sm: "h-10 rounded-lg px-4 text-xs",
        lg: "h-14 rounded-2xl px-10 text-base",
        hero: "h-auto px-12 py-6 rounded-2xl text-base",
        icon: "h-10 w-10",
        xl: "h-16 rounded-2xl px-12 text-lg font-black",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
