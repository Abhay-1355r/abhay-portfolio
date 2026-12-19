import React, { useEffect, useRef, useState } from "react";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";

const TAP_SPRING = { type: "spring", duration: 0.22, bounce: 0 };
const FLUID_SPRING = { type: "spring", duration: 0.35, bounce: 0.2 };
const DRAWER_SPRING = { type: "spring", duration: 0.35, bounce: 0.15 };

const NAV_ITEMS = [
  { id: "home", label: "Home", className: "nav-home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "resume", label: "Resume" },
];

const MORE_SECTIONS = [
  { id: "experience", label: "Experience & Achievements" },
  { id: "journey", label: "Journey & Focus" },
  { id: "life", label: "Life & Gallery" },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 1080px)").matches : false
  );
  const shouldReduceMotion = useReducedMotion();
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const dropdownButtonRef = useRef(null);

  const closeNav = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const activationLine = window.innerHeight * 0.3;
      let current = sections[0]?.id || "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationLine) {
          current = section.id;
        } else {
          break;
        }
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = sections.at(-1)?.id || current;
      }
      setActiveSection((active) => (active === current ? active : current));
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        closeNav();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (dropdownOpen) {
          setDropdownOpen(false);
          dropdownButtonRef.current?.focus();
        } else if (menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, dropdownOpen]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1080px)");
    const handleMatch = (event) => {
      setIsMobile(event.matches);
      if (!event.matches) closeNav();
    };
    setIsMobile(mobileQuery.matches);
    mobileQuery.addEventListener("change", handleMatch);
    return () => mobileQuery.removeEventListener("change", handleMatch);
  }, []);

  const moreActive = MORE_SECTIONS.some((item) => item.id === activeSection);

  const renderNavContent = () => (
    <>
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <m.a
            key={item.id}
            className={`${item.className || ""} ${isActive ? "nav-active" : ""}`.trim()}
            href={`#${item.id}`}
            onClick={closeNav}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            transition={TAP_SPRING}
            aria-current={isActive ? "location" : undefined}
          >
            {isActive && (
              <m.span
                className="nav-active-pill"
                layoutId={shouldReduceMotion ? undefined : "active-nav-pill"}
                transition={FLUID_SPRING}
              />
            )}
            {item.label}
          </m.a>
        );
      })}

      <div className="nav-dropdown">
        <m.button
          ref={dropdownButtonRef}
          type="button"
          className={moreActive ? "nav-active" : ""}
          aria-controls="more-menu"
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          transition={TAP_SPRING}
          onClick={() => setDropdownOpen((open) => !open)}
        >
          {moreActive && (
            <m.span
              className="nav-active-pill"
              layoutId={shouldReduceMotion ? undefined : "active-nav-pill"}
              transition={FLUID_SPRING}
            />
          )}
          More{" "}
          <ChevronDown
            size={14}
            className={dropdownOpen ? "chevron-rotated" : ""}
            aria-hidden="true"
          />
        </m.button>
        <AnimatePresence>
          {dropdownOpen && (
            <m.div
              className="dropdown-panel"
              id="more-menu"
              role="menu"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.14 }
                  : { type: "spring", duration: 0.2, bounce: 0 }
              }
            >
              {MORE_SECTIONS.map((item) => (
                <m.a
                  key={item.id}
                  href={`#${item.id}`}
                  role="menuitem"
                  className={activeSection === item.id ? "dropdown-item-active" : ""}
                  onClick={closeNav}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  transition={TAP_SPRING}
                >
                  {item.label}
                </m.a>
              ))}
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <m.a
        className={`nav-contact ${activeSection === "contact" ? "nav-contact-active" : ""}`}
        href="#contact"
        onClick={closeNav}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
        transition={TAP_SPRING}
        aria-current={activeSection === "contact" ? "location" : undefined}
      >
        Contact
      </m.a>

      <m.button
        type="button"
        className="theme-toggle theme-toggle-desktop"
        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
        transition={TAP_SPRING}
        onClick={() => {
          closeNav();
          onToggleTheme();
        }}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        aria-pressed={theme === "light"}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </m.button>
    </>
  );

  return (
    <header className="site-header" ref={headerRef}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <m.a
        className="wordmark"
        href="#home"
        aria-label="Abhay Pratap Singh — Home"
        onClick={closeNav}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
        transition={TAP_SPRING}
      >
        AS<span>.</span>
      </m.a>

      <div className="mobile-header-actions">
        <m.button
          type="button"
          className="theme-toggle theme-toggle-mobile"
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={TAP_SPRING}
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          aria-pressed={theme === "light"}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </m.button>
        <m.button
          type="button"
          ref={menuButtonRef}
          className="mobile-menu-toggle"
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          transition={TAP_SPRING}
          onClick={() => {
            setMenuOpen((open) => !open);
            setDropdownOpen(false);
          }}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </m.button>
      </div>

      {!isMobile && (
        <nav id="primary-navigation" className="site-nav" aria-label="Main navigation">
          {renderNavContent()}
        </nav>
      )}

      <AnimatePresence>
        {isMobile && menuOpen && (
          <>
            <m.div
              className="mobile-nav-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={closeNav}
              aria-hidden="true"
            />
            <m.nav
              id="primary-navigation"
              className="site-nav nav-mobile-drawer"
              aria-label="Main navigation"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={shouldReduceMotion ? { duration: 0.14 } : DRAWER_SPRING}
            >
              {renderNavContent()}
            </m.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
