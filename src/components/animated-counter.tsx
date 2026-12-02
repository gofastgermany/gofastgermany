"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedCounter({ value, suffix = "", duration = 1600 }: { value: number; suffix?: string; duration?: number }) {
  // Keep the final value available in server-rendered HTML and without JavaScript.
  const [displayValue, setDisplayValue] = useState(value);
  const element = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = element.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!target || motionPreference.matches || !("IntersectionObserver" in window)) return;

    let frame = 0;
    let started = false;
    setDisplayValue(0);

    const observer = new IntersectionObserver(entries => {
      if (started || !entries.some(entry => entry.isIntersecting)) return;
      started = true;
      observer.disconnect();
      const start = performance.now();

      function animate(now: number) {
        const progress = Math.min((now - start) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.floor(value * easedProgress));
        if (progress < 1) frame = requestAnimationFrame(animate);
      }

      frame = requestAnimationFrame(animate);
    }, { threshold: 0.35 });

    function handleMotionChange(event: MediaQueryListEvent) {
      if (!event.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      setDisplayValue(value);
    }

    observer.observe(target);
    motionPreference.addEventListener("change", handleMotionChange);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motionPreference.removeEventListener("change", handleMotionChange);
    };
  }, [value, duration]);

  return <span className="stat-counter" ref={element}>
    <span className="counter-accessible">{value}{suffix}</span>
    <span aria-hidden="true">{displayValue}{suffix}</span>
  </span>;
}
