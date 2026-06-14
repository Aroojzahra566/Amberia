import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-bg-elevated text-text-primary border border-luxury-border hover:border-gold/30 luxury-shadow",
        gold: "bg-gold text-bg-primary hover:bg-gold-champagne luxury-shadow-gold gold-shimmer-hover",
        outline:
          "border border-luxury-border bg-transparent text-text-primary hover:border-gold/50 hover:text-gold-champagne",
        ghost: "bg-transparent text-text-secondary hover:text-gold",
        glass:
          "glass text-text-primary hover:border-gold/25 luxury-shadow",
      },
      size: {
        sm: "h-9 px-4 text-xs tracking-widest uppercase",
        md: "h-12 px-8 text-xs tracking-[0.15em] uppercase",
        lg: "h-14 px-10 text-sm tracking-[0.15em] uppercase",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      data-cursor="pointer"
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
