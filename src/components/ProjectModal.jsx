import React, { useEffect, useRef } from "react";
import {
  m,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
} from "framer-motion";
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Info,
  Layers,
  Wrench,
  Cpu,
  AlertTriangle,
  Image as ImageIcon,
} from "lucide-react";
import { ProjectVisual } from "./ProjectVisuals";
import { useModalFocusTrap } from "./useModalFocusTrap";

const TAP_SPRING = { type: "spring", duration: 0.22, bounce: 0 };
const MODAL_SPRING = { type: "spring", duration: 0.35, bounce: 0.2 };

function rubberBand(distance, max = 72) {
  return (1 - 1 / (distance * 0.006 + 1)) * max;
}

export default function ProjectModal({ project, originOffsetY = 18, onClose }) {
  const panelRef = useRef(null);
  const bodyRef = useRef(null);
  const closeButtonRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const y = useMotionValue(0);
  const dragScale = useTransform(y, (val) =>
    shouldReduceMotion || val <= 0 ? 1 : Math.max(0.92, 1 - val / 2400)
  );
  const morphRadius = useTransform(y, [0, 220], [22, 32]);
  const backdropFade = useTransform(y, [0, 380], [1, 0.3]);

  const yAnimRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    engaged: false,
    startY: 0,
    startX: 0,
    baseY: 0,
    samples: [],
  });

  useEffect(() => {
    if (!project) {
      yAnimRef.current?.stop();
      y.set(0);
    } else if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project, y]);

  useModalFocusTrap(Boolean(project), panelRef, closeButtonRef, onClose);

  const computeVelocityY = (samples) => {
    if (samples.length < 2) return 0;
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
    return dt > 0.004 ? (last.y - first.y) / dt : 0;
  };

  const isBodyAtTop = () => !bodyRef.current || bodyRef.current.scrollTop <= 2;

  const handlePointerDown = (event) => {
    if (shouldReduceMotion || !project) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button, a, input, textarea")) return;
    if (!isBodyAtTop() && !event.target.closest(".modal-header")) return;

    yAnimRef.current?.stop();
    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      engaged: false,
      startY: event.clientY,
      startX: event.clientX,
      baseY: y.get(),
      samples: [{ y: event.clientY, t: now }],
    };
  };

  const handlePointerMove = (event) => {
    const state = dragRef.current;
    if (!state.active || event.pointerId !== state.pointerId) return;

    const dy = event.clientY - state.startY;
    const dx = event.clientX - state.startX;
    const now = performance.now();
    state.samples.push({ y: event.clientY, t: now });
    if (state.samples.length > 8) state.samples.shift();

    if (!state.engaged) {
      if (Math.abs(dy) < 10 && Math.abs(dx) < 10) return;
      if (Math.abs(dx) > Math.abs(dy) || (dy < 0 && !isBodyAtTop())) {
        state.active = false;
        return;
      }
      if (!isBodyAtTop() && !event.target.closest(".modal-header")) {
        state.active = false;
        return;
      }
      state.engaged = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        /* Capture optional if pointer left. */
      }
    }

    const rawY = state.baseY + dy;
    if (rawY < 0) {
      y.set(-rubberBand(-rawY, 72));
    } else {
      y.set(rawY);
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

    if (!state.engaged) return;

    const vy = computeVelocityY(state.samples);
    const currentY = y.get();
    const projectedY = currentY + vy * 0.18;

    if (currentY > 0 && (projectedY > 120 || vy > 600)) {
      onClose();
    } else {
      yAnimRef.current = animate(y, 0, { ...MODAL_SPRING, velocity: vy });
    }
  };

  const hasScreenshots = Boolean(project?.screenshots && project.screenshots.length > 0);

  return (
    <AnimatePresence>
      {project && (
        <m.div
          className="modal-backdrop modal-backdrop-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.15 : 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <m.div
            className="lightbox-scrim-layer"
            style={{ opacity: shouldReduceMotion ? 1 : backdropFade }}
            aria-hidden="true"
          />
          <m.div
            ref={panelRef}
            className="modal-panel paper-card"
            style={
              shouldReduceMotion
                ? undefined
                : { y, scale: dragScale, borderRadius: morphRadius, zIndex: 1 }
            }
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: originOffsetY, scale: 0.96 }
            }
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: originOffsetY * 0.75, scale: 0.96 }
            }
            transition={shouldReduceMotion ? { duration: 0.15 } : MODAL_SPRING}
            onClick={(event) => event.stopPropagation()}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrCancel}
            onPointerCancel={handlePointerUpOrCancel}
          >
            <div className="modal-header">
              <div className="modal-header-copy">
                <div className="modal-meta-row">
                  <span className="project-number">{project.category}</span>
                  <span className={`status-pill status-${project.statusTone}`}>
                    {project.status}
                  </span>
                </div>
                <h3 id="project-modal-title">{project.title}</h3>
                <p className="modal-tagline">{project.tagline}</p>
              </div>
              <m.button
                ref={closeButtonRef}
                type="button"
                className="modal-close"
                onClick={onClose}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                transition={TAP_SPRING}
                aria-label="Close case study"
              >
                <X size={20} />
              </m.button>
            </div>

            <div className="modal-body" ref={bodyRef} tabIndex={0} aria-label="Project details">
              <section className="modal-visual-stage" aria-label="Project preview and screenshots">
                {hasScreenshots ? (
                  <div className="case-screenshots-grid">
                    {project.screenshots.map((shot) => (
                      <figure key={shot.src} className="case-screenshot-item">
                        <img
                          src={shot.src}
                          alt={shot.alt || `${project.title} preview`}
                          loading="lazy"
                          decoding="async"
                        />
                        {shot.caption && <figcaption>{shot.caption}</figcaption>}
                      </figure>
                    ))}
                  </div>
                ) : (
                  <div className="modal-preview-frame">
                    <ProjectVisual project={project} />
                    <p className="modal-preview-caption">
                      <ImageIcon size={13} aria-hidden="true" />
                      <span>
                        Interactive UI preview · Add image files to{" "}
                        <code>project.screenshots</code> anytime.
                      </span>
                    </p>
                  </div>
                )}
              </section>

              <div className="case-study-grid">
                <section className="case-block">
                  <h4>Problem Statement</h4>
                  <p>{project.problem}</p>
                </section>
                <section className="case-block">
                  <h4>Proposed Solution</h4>
                  <p>{project.solution}</p>
                </section>
              </div>

              <section className="case-block">
                <h4>
                  <Layers size={15} aria-hidden="true" /> Key Features
                </h4>
                <ul className="case-feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="case-block">
                <h4>
                  <Wrench size={15} aria-hidden="true" /> My Contribution
                </h4>
                <p className="case-contribution-note">{project.contribution}</p>
              </section>

              {project.architecture && (
                <section className="case-block">
                  <h4>
                    <Cpu size={15} aria-hidden="true" /> Architecture &amp; Technical Implementation
                  </h4>
                  <p>{project.architecture}</p>
                </section>
              )}

              {project.challenges && (
                <section className="case-block">
                  <h4>
                    <AlertTriangle size={15} aria-hidden="true" /> Challenges &amp; Solutions
                  </h4>
                  <p>{project.challenges}</p>
                </section>
              )}

              <section className="case-block">
                <h4>Technologies Used</h4>
                <div className="modal-tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </section>
            </div>

            <div className="modal-links">
              {project.repoUrl ? (
                <m.a
                  className="paper-button paper-button-primary"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  transition={TAP_SPRING}
                >
                  <Github size={16} aria-hidden="true" /> View Repository
                </m.a>
              ) : (
                <m.a
                  className="paper-button paper-button-outline"
                  href={project.fallbackGithub}
                  target="_blank"
                  rel="noreferrer"
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  transition={TAP_SPRING}
                >
                  <Github size={16} aria-hidden="true" /> {project.repoLabel}
                </m.a>
              )}

              {project.liveUrl ? (
                <m.a
                  className="paper-button paper-button-primary"
                  href={project.liveUrl}
                  target={project.isSelf ? undefined : "_blank"}
                  rel={project.isSelf ? undefined : "noreferrer"}
                  onClick={project.isSelf ? onClose : undefined}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  transition={TAP_SPRING}
                >
                  <ExternalLink size={16} aria-hidden="true" /> {project.liveLabel}
                </m.a>
              ) : (
                <span className="modal-placeholder-chip">
                  <Info size={14} aria-hidden="true" /> Live demo: {project.liveLabel}
                </span>
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
