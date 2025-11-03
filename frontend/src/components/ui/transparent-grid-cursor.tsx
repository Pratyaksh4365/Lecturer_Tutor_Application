"use client";
import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export const TransparentGridCursor = React.memo(
  ({ className }: { className?: string }) => {
    const cursorPositionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const cursorPosition = cursorPositionRef.current;
      if (!cursorPosition) return;

      let targetX = 0, targetY = 0;
      let currentX = 0, currentY = 0;

      const handleMouseMove = (e: MouseEvent) => {
        targetX = e.clientX;
        targetY = e.clientY;
      };

      const animate = () => {
        currentX += (targetX - currentX) * 0.5;
        currentY += (targetY - currentY) * 0.5;
        cursorPosition.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale3d(1, 1, 1)`;
        requestAnimationFrame(animate);
      };

      document.addEventListener('mousemove', handleMouseMove);
      animate();

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
      };
    }, []);

    return (
      <div className={cn("grid-wrapper", className)}>
        {/* Grid Section - All Transparent */}
        <section className="footer">
          <div className="pre-footer_grid">
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
            <div className="grid_cell reveal"></div>
          </div>
        </section>
        
        {/* Grid Lines with Cursor Effect */}
        <div className="grid-lines">
          <div 
            className="grid-lines_cursor-position" 
            ref={cursorPositionRef}
          >
            <div className="grid-lines_cursor"></div>
          </div>
        </div>

        <style jsx>{`
          .grid-wrapper {
            position: relative;
            width: 100%;
            height: 100vh;
            overflow: hidden;
          }

          .footer {
            width: 100%;
            position: absolute;
            z-index: 10;
          }

          .pre-footer_grid {
            grid-column-gap: 2px;
            grid-row-gap: 2px;
            grid-template-rows: 1fr 1fr 1fr;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            grid-auto-columns: 1fr;
            height: 100vh;
            width: 100%;
            display: grid;
            position: relative;
          }

          .grid_cell {
            position: relative;
            display: flex;
            flex-flow: column;
            width: 100%;
            padding: 10px;
            background-color: #111;
          }

          .grid_cell.reveal {
            background-color: transparent;
          }

          .grid-lines {
            position: relative;
            overflow: hidden;
            width: 100%;
            height: 100vh;
          }

          .grid-lines_cursor-position {
            position: absolute;
            top: 0;
            left: 0;
            transform-style: preserve-3d;
            will-change: transform;
            pointer-events: none;
          }

          .grid-lines_cursor {
            aspect-ratio: 1;
            width: 150px;
            border-radius: 50%;
            background-image: radial-gradient(
              circle farthest-corner at 50% 50%,
              rgba(187, 187, 187, 0.3) 10%,
              transparent 80%
            );
            position: absolute;
            top: -100;
            left: -100;
            opacity: 1;
            filter: blur(10px);
            pointer-events: none;
          }
        `}</style>
      </div>
    );
  }
);

TransparentGridCursor.displayName = "TransparentGridCursor";
