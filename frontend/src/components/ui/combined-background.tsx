"use client";
import React from "react";
import { BackgroundBeams } from "./background-beams";
import { GridCursor } from "./grid-cursor";
import { cn } from "@/lib/utils";

export const CombinedBackground = React.memo(
  ({ className }: { className?: string }) => {
    return (
      <div className={cn("relative w-full h-full", className)}>
        {/* Grid Cursor Effect (bottom layer) */}
        <div className="absolute inset-0 z-0">
          <GridCursor />
        </div>
        
        {/* Background Beams (middle layer) */}
        <div className="absolute inset-0 z-15">
          <BackgroundBeams />
        </div>
      </div>
    );
  }
);

CombinedBackground.displayName = "CombinedBackground";
