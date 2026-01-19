"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export const TooltipProvider = ({ children }: { children: React.ReactNode }) => <>{children}</>

export const Tooltip = ({ children }: { children: React.ReactNode }) => <div className="relative group inline-block">{children}</div>

export const TooltipTrigger = ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={cn("inline-block cursor-help", className)}>{children}</div>

export const TooltipContent = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={cn(
        "absolute z-50 overflow-hidden rounded-md",
        "bg-gray-900 text-white shadow-md bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[200px] text-center hidden group-hover:block px-3 py-1.5 text-xs animate-in fade-in-0 zoom-in-95",
        className
    )}>
        {children}
        <div className="absolute left-1/2 -translate-x-1/2 top-full border-4 border-transparent border-t-gray-900" />
    </div>
)
