import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-mono font-black uppercase tracking-[0.2em] transition-all focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-luminous-emerald text-midnight-navy shadow-lg shadow-luminous-emerald/20 hover:bg-luminous-emerald/90",
        secondary:
          "border-transparent bg-warm-gold text-midnight-navy hover:bg-warm-gold/90",
        premium:
          "border-luminous-emerald/30 bg-luminous-emerald/10 text-luminous-emerald backdrop-blur-md hover:bg-luminous-emerald/20",
        outline: 
          "border-white/10 text-iridescent-pearl/60 hover:border-luminous-emerald/40 hover:text-luminous-emerald",
        destructive:
          "border-transparent bg-red-500/20 text-red-400 hover:bg-red-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
