"use client";

import React, { useEffect, useRef } from "react";
import { getDisplacementFilter } from "@/lib/liquidGlass";

interface Props {
  className?: string;
  depth?: number;
  strength?: number;
  chromaticAberration?: number;
  blur?: number;
  color?: "black" | "white" | "transparent";
  background?: string;
  freeze?: boolean;
  noMorph?: boolean;
  button?: boolean;
  inline?: boolean;
  children?: React.ReactNode;
}

export function LiquidGlass({
  className = "",
  depth = 10,
  strength = 100,
  chromaticAberration = 0,
  blur = 0,
  color = "transparent",
  background,
  freeze,
  noMorph,
  button,
  inline,
  children,
}: Props) {
  const glassRef = useRef<HTMLDivElement | HTMLSpanElement>(null);

  useEffect(() => {
    const glass = glassRef.current;
    if (!glass) return;

    const liquidGlass = glass.querySelector("#liquid-glass") as HTMLElement;
    const bgImageImg = glass.querySelector(".lg-bg-image img") as HTMLImageElement;
    const content = glass.querySelector(".lg-content") as HTMLElement;
    const spinner = glass.querySelector(".lg-bg-image") as HTMLElement;
    const spinnerImage = spinner?.querySelector("img") as HTMLImageElement;

    const redrawGlass = () => {
      if (!content) return;
      const rect = content.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);

      const saturate = button ? 1.2 : 1.5;
      const brightness = button ? 1.6 : 1.1;
      const radius = parseFloat(getComputedStyle(glass).borderRadius || "0");

      if (liquidGlass) {
        liquidGlass.style.height = `${height}px`;
        liquidGlass.style.width = `${width}px`;

        const testEl = document.createElement("div");
        testEl.style.cssText = "backdrop-filter: url(#test)";
        const supportsBackdropFilterUrl =
          testEl.style.backdropFilter === "url(#test)" ||
          testEl.style.backdropFilter === 'url("#test")';

        if (supportsBackdropFilterUrl) {
          liquidGlass.style.backdropFilter = `blur(${blur / 2}px) url('${getDisplacementFilter(
            { height, width, radius, depth, strength, chromaticAberration }
          )}') blur(${blur}px) brightness(${brightness}) saturate(${saturate})`;
        } else {
          if (spinner && spinnerImage) {
            spinnerImage.style.filter = `blur(${width / 50}px) saturate(180%)`;
          } else {
            // @ts-ignore
            liquidGlass.style["WebkitBackdropFilter"] = `blur(${width / 10}px) saturate(180%)`;
            liquidGlass.style.backdropFilter = `blur(${width / 10}px) saturate(180%)`;
          }
        }
      }

      if (bgImageImg) {
        bgImageImg.style.width = `${width}px`;
        bgImageImg.style.height = `${width}px`;
      }
    };

    redrawGlass();

    const resizeObserver = new ResizeObserver(() => {
      redrawGlass();
    });
    resizeObserver.observe(glass);

    return () => {
      resizeObserver.disconnect();
    };
  }, [blur, chromaticAberration, depth, strength, button, freeze]);

  const wrapperClasses = `${className} liquid-glass ${
    inline ? "inline-flex align-middle" : "w-max"
  } ${
    button
      ? "button cursor-pointer shadow-[0px_0px_1px_white] origin-[top_center] hover:scale-[1.05] hover:-rotate-1 transition-all duration-300"
      : ""
  } relative overflow-hidden`;

  const overlayStyle = {
    background: noMorph
      ? "rgba(255, 255, 255, 0.1)"
      : button
      ? "rgba(255, 255, 255, 0.1)"
      : "rgba(0, 0, 0, 0.3)",
  };

  const contentClasses = `lg-content relative z-[3] flex w-full h-full items-center justify-center text-center`;

  const renderContent = () => (
    <>
      <span className="lg-overlay-bg absolute inset-0 z-[1]" style={overlayStyle} />

      {!inline && background && (
        <div className="lg-bg-container absolute inset-0 z-0 overflow-hidden">
          <div
            className={`${
              !freeze ? "hover:animate-[spin_20s_linear_infinite]" : ""
            } lg-bg-image absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2`}
          >
            <img src={background} style={{ willChange: "filter" }} alt="bg" className="max-w-none" />
          </div>
        </div>
      )}

      {inline ? (
        <span className={contentClasses}>{children}</span>
      ) : (
        <div className={contentClasses}>{children}</div>
      )}

      {inline ? (
        <span className="lg-filter-layer absolute inset-0 z-[2] pointer-events-none">
          <span id="liquid-glass" className={`glass-box m-0 glass-${color} ${className}`} />
        </span>
      ) : (
        <div className="lg-filter-layer absolute inset-0 z-[2] pointer-events-none">
          <div id="liquid-glass" className={`glass-box m-0 glass-${color} ${className}`} />
        </div>
      )}
    </>
  );

  if (inline) {
    return (
      <span ref={glassRef as React.RefObject<HTMLSpanElement>} className={wrapperClasses}>
        {renderContent()}
      </span>
    );
  }

  return (
    <div ref={glassRef as React.RefObject<HTMLDivElement>} className={wrapperClasses}>
      {renderContent()}
    </div>
  );
}
