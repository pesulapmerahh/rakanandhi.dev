import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "default" | "outline" | "ghost" | "accent";
  size?: "default" | "sm" | "lg" | "icon";
}

type ButtonRef = HTMLButtonElement | HTMLElement;
type SlottableChildProps = {
  className?: string;
  children?: React.ReactNode;
};

const Button = React.forwardRef<ButtonRef, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap font-heading font-bold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 brutal-border brutal-shadow brutal-shadow-hover active:translate-x-[4px] active:translate-y-[4px]";

    const variants = {
      default: "bg-primary text-primary-foreground",
      accent: "bg-neon text-black hover:bg-[#c4d600]",
      outline: "bg-background text-foreground",
      ghost: "shadow-none hover:bg-accent hover:text-accent-foreground",
    };

    const sizes = {
      default: "h-12 px-6 py-2 text-base",
      sm: "h-9 px-3 text-sm",
      lg: "h-14 px-8 text-lg",
      icon: "h-12 w-12",
    };

    const compClass = cn(
      baseStyles,
      variants[variant],
      sizes[size],
      variant === "ghost" ? "shadow-none hover:shadow-none border-transparent hover:border-transparent active:translate-x-0 active:translate-y-0" : "",
      className
    );

    if (asChild && React.isValidElement<SlottableChildProps>(children)) {
      return React.cloneElement(children, {
        ...props,
        className: cn(compClass, children.props.className),
        ref,
      } as SlottableChildProps & { ref: React.Ref<ButtonRef> });
    }

    return (
      <button
        className={compClass}
        ref={ref as React.Ref<HTMLButtonElement>}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
