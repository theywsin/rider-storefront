"use client";

import { animate } from "animejs";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export function DepthSurface({
  children,
  className,
  kind,
}: {
  children: ReactNode;
  className: string;
  kind: "hero" | "product" | "collection";
}) {
  const layer = useRef<HTMLDivElement>(null);
  const animation = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function reset() {
      animation.current?.cancel();
      layer.current?.style.removeProperty("transform");
    }

    preference.addEventListener("change", reset);
    return () => {
      preference.removeEventListener("change", reset);
      reset();
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>, active: boolean) {
    if (
      !layer.current ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    ) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = active ? (event.clientX - bounds.left) / bounds.width - 0.5 : 0;
    const y = active ? (event.clientY - bounds.top) / bounds.height - 0.5 : 0;
    const strength = kind === "hero" ? 9 : 6;

    animation.current?.cancel();
    animation.current = animate(layer.current, {
      rotateX: -y * strength,
      rotateY: x * strength,
      translateX: x * strength,
      translateY: y * strength,
      translateZ: active ? strength : 0,
      duration: 160,
      ease: "outQuad",
    });
  }

  return (
    <div
      className={className}
      data-depth={kind}
      onPointerEnter={(event) => move(event, true)}
      onPointerMove={kind === "hero" ? (event) => move(event, true) : undefined}
      onPointerLeave={(event) => move(event, false)}
    >
      <div className="depth-stage" ref={layer}>{children}</div>
    </div>
  );
}
