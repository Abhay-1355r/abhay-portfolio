import React, { useCallback, useEffect, useRef } from "react";
import {
  m,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
} from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useModalFocusTrap } from "./useModalFocusTrap";

const TAP_SPRING = { type: "spring", duration: 0.22, bounce: 0 };
const OPEN_SPRING = { type: "spring", duration: 0.35, bounce: 0.2 };
const SNAP_SPRING = { type: "spring", duration: 0.35, bounce: 0.2 };
const SLIDE_SPRING = { type: "spring", duration: 0.35, bounce: 0.2 };

function rubberBand(distance, max = 90) {
  return (1 - 1 / (distance * 0.006 + 1)) * max;
}

export default function Lightbox({ moments, activeIndex, onClose, onNavigate }) {
  const frameRef = useRef(null);
  const closeRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const current = activeIndex !== null ? moments[activeIndex] : null;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dragRotate = useTransform(x, (val) => (shouldReduceMotion ? 0 : val * 0.025));
  const dragScale = useTransform(y, (val) =>
    shouldReduceMotion || val <= 0 ? 1 : Math.max(0.84, 1 - val / 1600)
  );
  const morphRadius = useTransform(y, [0, 260], [22, 34]);
  const backdropFade = useTransform(y, [0, 420], [1, 0.25]);

  const xAnimRef = useRef(null);
  const yAnimRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    axis: null,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
    samples: [],
  });

  useEffect(() => {
    if (activeIndex === null) {
      xAnimRef.current?.stop();
      yAnimRef.current?.stop();
      x.set(0);
      y.set(0);
    }
  }, [activeIndex, x, y]);

  const handleArrows = useCallback(
    (event) => {
      if (activeIndex === null) return;
      if (event.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + moments.length) % moments.length);
      } else if (event.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % moments.length);
      }
    },
    [activeIndex, moments.length, onNavigate]
  );

  useModalFocusTrap(activeIndex !== null, frameRef, closeRef, onClose, handleArrows);

  const computeVelocity = (samples) => {
    if (samples.length < 2) return { vx: 0, vy: 0 };
    const last = samples[samples.length - 1];
    const cutoff = last.t - 85;
    let first = samples[0];
    for (let i = samples.length - 2; i >= 0; i -= 1) {
      if (samples[i].t >= cutoff) {
        first = samples[i];
      } else {
        break;
      }
    }
    const dt = (last.t - first.t) / 1000;
    if (dt <= 0.004) return { vx: 0, vy: 0 };
    return {
      vx: (last.x - first.x) / dt,
      vy: (last.y - first.y) / dt,
    };
  };

  const handlePointerDown = (event) => {
    if (shouldReduceMotion || activeIndex === null) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button")) return;

    xAnimRef.current?.stop();
    yAnimRef.current?.stop();

    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      axis: null,
      startX: event.clientX,
      startY: event.clientY,
      baseX: x.get(),
      baseY: y.get(),
      samples: [{ x: event.clientX, y: event.clientY, t: now }],
    };
  };

  const handlePointerMove = (event) => {
    const state = dragRef.current;
    if (!state.active || event.pointerId !== state.pointerId) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    const now = performance.now();

    state.samples.push({ x: event.clientX, y: event.clientY, t: now });
    if (state.samples.length > 8) state.samples.shift();

    if (!state.axis) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      state.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        /* Capture is optional if pointer already left. */
      }
    }

    if (state.axis === "x") {
      const rawX = state.baseX + dx;
      const atStart = activeIndex === 0 && rawX > 0;
      const atEnd = activeIndex === moments.length - 1 && rawX < 0;
      if (atStart) {
        x.set(rubberBand(rawX, 110));
      } else if (atEnd) {
        x.set(-rubberBand(-rawX, 110));
      } else {
        x.set(rawX);
      }
    } else if (state.axis === "y") {
      const rawY = state.baseY + dy;
      if (rawY < 0) {
        y.set(-rubberBand(-rawY, 90));
      } else {
        y.set(rawY);
      }
    }
  };

  const handlePointerUpOrCancel = (event) => {
    const state = dragRef.current;
    if (!state.active || event.pointerId !== state.pointerId) return;
    state.active = false;

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      /* Ignore if already released. */
    }

    const { vx, vy } = computeVelocity(state.samples);

    if (state.axis === "x") {
      const currentX = x.get();
      const projectedX = currentX + vx * 0.18;
      const canGoNext = activeIndex < moments.length - 1;
      const canGoPrev = activeIndex > 0;

      if (canGoNext && (projectedX < -110 || vx < -500)) {
        onNavigate(activeIndex + 1);
        x.set(44);
        xAnimRef.current = animate(x, 0, {
          ...SLIDE_SPRING,
          velocity: Math.max(-900, Math.min(0, vx * 0.35)),
        });
      } else if (canGoPrev && (projectedX > 110 || vx > 500)) {
        onNavigate(activeIndex - 1);
        x.set(-44);
        xAnimRef.current = animate(x, 0, {
          ...SLIDE_SPRING,
          velocity: Math.min(900, Math.max(0, vx * 0.35)),
        });
      } else {
        xAnimRef.current = animate(x, 0, { ...SNAP_SPRING, velocity: vx });
      }
      if (y.get() !== 0) {
        yAnimRef.current = animate(y, 0, SNAP_SPRING);
      }
    } else if (state.axis === "y") {
      const currentY = y.get();
      const projectedY = currentY + vy * 0.18;
      if (currentY > 0 && (projectedY > 120 || vy > 600)) {
        onClose();
      } else {
        yAnimRef.current = animate(y, 0, { ...SNAP_SPRING, velocity: vy });
      }
      if (x.get() !== 0) {
        xAnimRef.current = animate(x, 0, SNAP_SPRING);
      }
    }
  };

  return (
    <AnimatePresence>
      {current && (
        <m.div
          className="modal-backdrop lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.15 : 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${activeIndex + 1} of ${moments.length}: ${current.label}`}
        >
          <m.div
            className="lightbox-scrim-layer"
            style={{ opacity: shouldReduceMotion ? 1 : backdropFade }}
            aria-hidden="true"
          />
          <m.div
            ref={frameRef}
            className="lightbox-frame"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            transition={shouldReduceMotion ? { duration: 0.15 } : OPEN_SPRING}
            onClick={(event) => event.stopPropagation()}
          >
            <m.button
              ref={closeRef}
              type="button"
              className="lightbox-close"
              onClick={onClose}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              transition={TAP_SPRING}
              aria-label="Close photo viewer"
            >
              <X size={20} />
            </m.button>

            <m.button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={() => onNavigate((activeIndex - 1 + moments.length) % moments.length)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              transition={TAP_SPRING}
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} />
            </m.button>

            <m.figure
              className="lightbox-figure"
              style={
                shouldReduceMotion
                  ? undefined
                  : { x, y, rotate: dragRotate, scale: dragScale, borderRadius: morphRadius }
              }
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
            >
              <img src={current.src} alt={current.alt} draggable={false} />
              <figcaption>
                <div>
                  <span className="life-card-label">{current.label}</span>
                  <span className="life-card-note">{current.note}</span>
                </div>
                <span className="life-card-number">
                  0{activeIndex + 1} / 0{moments.length}
                </span>
              </figcaption>
            </m.figure>

            <m.button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={() => onNavigate((activeIndex + 1) % moments.length)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              transition={TAP_SPRING}
              aria-label="Next photo"
            >
              <ChevronRight size={22} />
            </m.button>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
