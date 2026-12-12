import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "btn-sheen relative isolate overflow-hidden rounded-xl bg-gradient-brand text-white shadow-btn-gradient hover:-translate-y-px hover:brightness-110 hover:shadow-btn-gradient-hover active:scale-[0.99] motion-reduce:hover:translate-y-0",
        accent:
          "btn-sheen relative isolate overflow-hidden rounded-xl bg-gradient-brand text-white shadow-btn-gradient hover:-translate-y-px hover:brightness-110 hover:shadow-btn-gradient-hover active:scale-[0.99] motion-reduce:hover:translate-y-0",
        "accent-outline":
          "rounded-xl border border-[rgba(124,58,237,0.32)] bg-white/85 text-[#4338CA] shadow-[0_2px_12px_rgba(124,58,237,0.08)] hover:-translate-y-px hover:border-[rgba(124,58,237,0.48)] hover:bg-white hover:shadow-[0_6px_20px_rgba(124,58,237,0.12)] active:scale-[0.99] motion-reduce:hover:translate-y-0",
        secondary:
          "rounded-xl border border-[#dde5f2] bg-white/90 text-[#071225] shadow-soft hover:border-[rgba(120,130,180,0.45)] hover:bg-white active:scale-[0.99]",
        inverse:
          "rounded-xl border border-white/25 bg-white/[0.05] text-white hover:-translate-y-px hover:border-white/40 hover:bg-white/[0.1] active:scale-[0.99] motion-reduce:hover:translate-y-0",
        ghost:
          "rounded-lg text-[#64748b] hover:bg-white/70 hover:text-[#0b1426]",
        outline:
          "rounded-[10px] border border-[#dde5f2] bg-transparent text-[#0b1426] hover:border-[rgba(120,130,180,0.4)] hover:bg-white/80",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-7 text-base",
        sm: "h-10 rounded-lg px-5 text-sm",
        lg: "h-14 rounded-xl px-9 text-base",
        xl: "h-[3.75rem] rounded-xl px-10 text-[17px]",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
