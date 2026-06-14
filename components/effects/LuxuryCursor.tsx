"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const RING_LERP = 0.18;
const IDLE_EPSILON = 0.4;

export function LuxuryCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);

  const targetRef = useRef({ x: 0, y: 0 });
  const ringRef = useRef({ x: 0, y: 0 });
  const hoveringRef = useRef(false);
  const visibleRef = useRef(false);
  const rafRef = useRef(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const ringWrapRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const dotWrapRef = useRef<HTMLDivElement>(null);
  const dotInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setEnabled(!window.matchMedia("(max-width: 768px)").matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let disposed = false;
    let teardown: (() => void) | undefined;

    const setup = () => {
      if (disposed) return;
      if (!rootRef.current) {
        requestAnimationFrame(setup);
        return;
      }

      const root = rootRef.current;

      const lerp = (current: number, target: number, factor: number) =>
        current + (target - current) * factor;

      const setVisible = (visible: boolean) => {
        visibleRef.current = visible;
        root.style.opacity = visible ? "1" : "0";
      };

      const syncHoverStyles = () => {
        const hovering = hoveringRef.current;

        if (ringInnerRef.current && ringWrapRef.current) {
          const size = hovering ? 44 : 32;
          ringInnerRef.current.style.width = `${size}px`;
          ringInnerRef.current.style.height = `${size}px`;
          ringInnerRef.current.style.borderRadius = hovering ? "14%" : "50%";
          ringInnerRef.current.classList.toggle("is-hovering", hovering);
          ringWrapRef.current.style.opacity = hovering ? "0.75" : "0.45";
        }

        if (dotInnerRef.current) {
          const size = hovering ? 8 : 6;
          dotInnerRef.current.style.width = `${size}px`;
          dotInnerRef.current.style.height = `${size}px`;
          dotInnerRef.current.style.borderRadius = hovering ? "50%" : "2px";
          dotInnerRef.current.style.transform = hovering
            ? "rotate(0deg)"
            : "rotate(45deg)";
          dotInnerRef.current.classList.toggle("is-hovering", hovering);
        }
      };

      const placeDot = (x: number, y: number) => {
        if (!dotWrapRef.current) return;
        dotWrapRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      };

      const placeRing = (x: number, y: number) => {
        if (!ringWrapRef.current) return;
        ringWrapRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      };

      const stopRingLoop = () => {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
      };

      const animateRing = () => {
        if (!visibleRef.current) {
          stopRingLoop();
          return;
        }

        const target = targetRef.current;
        ringRef.current.x = lerp(ringRef.current.x, target.x, RING_LERP);
        ringRef.current.y = lerp(ringRef.current.y, target.y, RING_LERP);
        placeRing(ringRef.current.x, ringRef.current.y);

        const delta =
          Math.abs(ringRef.current.x - target.x) +
          Math.abs(ringRef.current.y - target.y);

        if (delta > IDLE_EPSILON) {
          rafRef.current = requestAnimationFrame(animateRing);
        } else {
          rafRef.current = 0;
        }
      };

      const startRingLoop = () => {
        if (!rafRef.current) {
          rafRef.current = requestAnimationFrame(animateRing);
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        targetRef.current.x = e.clientX;
        targetRef.current.y = e.clientY;

        placeDot(e.clientX, e.clientY);

        const hovering = !!(e.target as HTMLElement).closest(
          "a, button, [data-cursor='pointer']"
        );
        if (hovering !== hoveringRef.current) {
          hoveringRef.current = hovering;
          syncHoverStyles();
        }

        if (!visibleRef.current) {
          visibleRef.current = true;
          ringRef.current.x = e.clientX;
          ringRef.current.y = e.clientY;
          placeRing(e.clientX, e.clientY);
          setVisible(true);
          syncHoverStyles();
        }

        startRingLoop();
      };

      const onPointerLeave = () => {
        visibleRef.current = false;
        setVisible(false);
        stopRingLoop();
      };

      syncHoverStyles();
      setVisible(false);

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);

      teardown = () => {
        stopRingLoop();
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      };
    };

    setup();

    return () => {
      disposed = true;
      teardown?.();
    };
  }, [enabled]);

  if (!mounted || !enabled) return null;

  return createPortal(
    <div
      ref={rootRef}
      className="luxury-cursor-root"
      aria-hidden="true"
      style={{ opacity: 0 }}
    >
      <div ref={ringWrapRef} className="luxury-cursor-layer luxury-cursor-ring-wrap">
        <div ref={ringInnerRef} className="luxury-cursor-ring" />
      </div>

      <div ref={dotWrapRef} className="luxury-cursor-layer luxury-cursor-dot-wrap">
        <div ref={dotInnerRef} className="luxury-cursor-dot" />
      </div>
    </div>,
    document.body
  );
}
