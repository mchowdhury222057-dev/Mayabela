import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "ghostLight" | "link";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-500 ease-[var(--ease-poetic)] disabled:cursor-not-allowed disabled:opacity-50 active:translate-y-px";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-ivory border border-forest hover:bg-tealeaf hover:border-tealeaf shadow-[inset_0_0_0_1px_rgb(200_155_60/0)] hover:shadow-[inset_0_0_0_1px_rgb(200_155_60/0.45)]",
  outline:
    "border border-forest/35 text-forest bg-transparent hover:border-forest hover:bg-forest hover:text-ivory",
  light: "bg-ivory text-forest border border-ivory hover:bg-parchment hover:border-parchment",
  ghostLight:
    "border border-ivory/45 text-ivory bg-ivory/0 backdrop-blur-[2px] hover:bg-ivory/10 hover:border-ivory/80",
  link: "text-forest underline decoration-gold/60 decoration-1 underline-offset-[6px] hover:decoration-forest px-0",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.9rem]",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], variant === "link" ? "h-auto text-[0.95rem]" : sizes[size], className);
}

/** Renders an <a> when `href` is given, otherwise a <button>. */
export function Button(props: ButtonProps | LinkProps) {
  if (props.href !== undefined) {
    const { variant, size, className, children, ...rest } = props;
    return (
      <a className={buttonClasses(variant, size, className)} {...rest}>
        {children}
      </a>
    );
  }
  const { variant, size, className, children, type = "button", ...rest } = props;
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
