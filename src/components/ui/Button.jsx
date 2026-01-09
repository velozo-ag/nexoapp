import React from "react";
import { cn } from "../../lib/utils";
import { Loader2 } from "lucide-react";

const Button = React.forwardRef(
  (
    {
      className,
      variant = "primary",
      size = "default",
      isLoading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-xl font-bold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95";

    const variants = {
      primary:
        "bg-electric text-white hover:bg-electric-light shadow-glow-blue border border-transparent",
      secondary:
        "bg-titanium text-white hover:bg-titanium-light shadow-md border border-transparent",
      outline:
        "bg-transparent border-2 border-slate-200 text-titanium hover:border-electric hover:text-electric",
      ghost:
        "bg-transparent text-slate-500 hover:bg-slate-100 hover:text-titanium",
      danger: "bg-status-red text-white hover:bg-red-600 shadow-md",
      success: "bg-status-green text-white hover:bg-emerald-600 shadow-md",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      default: "h-11 px-6 text-sm",
      lg: "h-14 px-8 text-base",
      icon: "h-10 w-10",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
