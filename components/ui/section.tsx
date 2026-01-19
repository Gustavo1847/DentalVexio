
import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    spacing?: "none" | "sm" | "md" | "lg" | "xl";
    variant?: "default" | "alternate";
}

export function Section({
    className,
    spacing = "lg",
    variant = "default",
    ...props
}: SectionProps) {
    const spacings = {
        none: "py-0",
        sm: "py-12",
        md: "py-16 md:py-20",
        lg: "py-20 md:py-28",
        xl: "py-24 md:py-32",
    };

    const variants = {
        default: "bg-background",
        alternate: "bg-surface",
    };

    return (
        <section
            className={cn(
                variants[variant],
                spacings[spacing],
                className
            )}
            {...props}
        />
    );
}
