import React, { useEffect, useRef, useState } from "react";
import "./OrbitImages.css";

export interface OrbitImageItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  meta: string;
  orbit: "a" | "b";
}

export interface OrbitImagesProps {
  items: OrbitImageItem[];
  activeId: string;
  onSelect: (id: string) => void;
  baseDurationSec?: number;
}

/**
 * Adapted from React Bits OrbitImages (https://www.reactbits.dev/animations/orbit-images)
 * Extended for JICHANGX X-FOLD with dual intersecting diagonal SVG paths forming an X,
 * interactive orbit switching, speed multiplier, pause/resume, and brand selection linkage.
 */
const PATH_A =
  "M 90,95 C 180,15 480,315 570,485 C 480,555 180,255 90,95 Z";
const PATH_B =
  "M 570,95 C 480,15 180,315 90,485 C 180,555 480,255 570,95 Z";

export function OrbitImages({
  items,
  activeId,
  onSelect,
  baseDurationSec = 26,
}: OrbitImagesProps) {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [trackFilter, setTrackFilter] = useState<"both" | "a" | "b">("both");
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inViewRef = useRef(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (inViewRef.current) {
        setProgress((prev) => (prev + (dt * speed) / baseDurationSec) % 1);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, speed, baseDurationSec, reducedMotion]);

  const activeItem = items.find((i) => i.id === activeId) ?? items[0];
  const orbitAItems = items.filter((i) => i.orbit === "a");
  const orbitBItems = items.filter((i) => i.orbit === "b");

  const renderOrbitItem = (
    item: OrbitImageItem,
    index: number,
    total: number,
    path: string,
    reverse: boolean
  ) => {
    const baseOffset = index / Math.max(total, 1);
    const dirProgress = reverse ? (1 - progress + baseOffset) % 1 : (progress + baseOffset) % 1;
    const distancePct = `${(dirProgress * 100).toFixed(2)}%`;
    const isActive = item.id === activeId;
    const isDimmed = trackFilter !== "both" && trackFilter !== item.orbit;

    return (
      <button
        key={item.id}
        type="button"
        className={`xf-orbit-item ${isActive ? "xf-orbit-item--active" : ""} ${
          isDimmed ? "xf-orbit-item--dim" : ""
        }`}
        style={{
          offsetPath: `path("${path}")`,
          offsetDistance: distancePct,
          zIndex: isActive ? 18 : item.orbit === "a" ? 10 : 8,
        }}
        onClick={() => onSelect(item.id)}
        onMouseEnter={() => onSelect(item.id)}
        aria-label={`选择品牌 ${item.label}（${item.meta}）`}
      >
        <img src={item.src} alt={item.alt} width={108} height={88} loading="eager" />
        <span className="xf-orbit-item-tag">
          <span>{item.label}</span>
          <span>{item.meta}</span>
        </span>
      </button>
    );
  };

  return (
    <div ref={containerRef} aria-label="JICHANGX X-FOLD 交叉影像轨道装置">
      <div className="xf-orbit-stage">
        <svg
          className="xf-orbit-svg"
          viewBox="0 0 660 580"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={PATH_A}
            className={`xf-orbit-track xf-orbit-track--a ${
              trackFilter === "b" ? "xf-orbit-track--dim" : ""
            }`}
          />
          <path
            d={PATH_B}
            className={`xf-orbit-track xf-orbit-track--b ${
              trackFilter === "a" ? "xf-orbit-track--dim" : ""
            }`}
          />
        </svg>

        <div className="xf-orbit-layer">
          {orbitAItems.map((item, idx) =>
            renderOrbitItem(item, idx, orbitAItems.length, PATH_A, false)
          )}
          {orbitBItems.map((item, idx) =>
            renderOrbitItem(item, idx, orbitBItems.length, PATH_B, true)
          )}
        </div>

        {activeItem && (
          <div className="xf-orbit-center">
            <div className="xf-orbit-center-code">ACTIVE // {activeItem.meta}</div>
            <div className="xf-orbit-center-name">{activeItem.label}</div>
          </div>
        )}
      </div>

      <div className="xf-orbit-controls">
        <div className="xf-orbit-btn-group" role="group" aria-label="轨道切换">
          <button
            type="button"
            className="xf-orbit-ctrl-btn"
            aria-pressed={trackFilter === "both"}
            onClick={() => setTrackFilter("both")}
          >
            双轨 X
          </button>
          <button
            type="button"
            className="xf-orbit-ctrl-btn"
            aria-pressed={trackFilter === "a"}
            onClick={() => setTrackFilter("a")}
          >
            轨道 A
          </button>
          <button
            type="button"
            className="xf-orbit-ctrl-btn"
            aria-pressed={trackFilter === "b"}
            onClick={() => setTrackFilter("b")}
          >
            轨道 B
          </button>
        </div>

        <div className="xf-orbit-btn-group" role="group" aria-label="速度与播放控制">
          <button
            type="button"
            className="xf-orbit-ctrl-btn"
            aria-pressed={speed === 0.5}
            onClick={() => setSpeed(0.5)}
          >
            0.5x
          </button>
          <button
            type="button"
            className="xf-orbit-ctrl-btn"
            aria-pressed={speed === 1}
            onClick={() => setSpeed(1)}
          >
            1x
          </button>
          <button
            type="button"
            className="xf-orbit-ctrl-btn"
            aria-pressed={speed === 2}
            onClick={() => setSpeed(2)}
          >
            2x
          </button>
          <button
            type="button"
            className="xf-orbit-ctrl-btn"
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? "继续" : "暂停"}
          </button>
        </div>
      </div>
    </div>
  );
}
