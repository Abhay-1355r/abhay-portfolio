import React, { useRef, useState } from "react";
import { m } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Info,
} from "lucide-react";
import { profile } from "../data/portfolioData";

const UI_SPRING = { type: "spring", stiffness: 400, damping: 28 };
const TAP_SPRING = { type: "spring", duration: 0.22, bounce: 0 };

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name should be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please add a short subject.";
  }

  if (!values.message.trim()) {
    errors.message = "Please write a message.";
  } else if (values.message.trim().length < 15) {
    errors.message = "Message should be at least 15 characters.";
  }

  return errors;
}

export default function ContactSection() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lastFormattedMessage, setLastFormattedMessage] = useState("");
  const submittingRef = useRef(false);
  const hasEndpoint = Boolean(profile.contactFormEndpoint);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status.type !== "idle") {
      setStatus({ type: "idle", text: "" });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(lastFormattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus({
        type: "error",
        text: "Could not access the clipboard automatically. Please copy the message manually.",
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLastFormattedMessage("");
      setStatus({
        type: "error",
        text: "Please fix the highlighted fields before submitting.",
      });
      return;
    }

    const formatted = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Subject: ${values.subject.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");
    setLastFormattedMessage(formatted);

    if (hasEndpoint) {
      submittingRef.current = true;
      setSubmitting(true);
      try {
        const res = await fetch(profile.contactFormEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setValues(INITIAL_FORM);
        setStatus({
          type: "success",
          text: "Your message has been delivered. Thank you for reaching out!",
        });
      } catch {
        setStatus({
          type: "error",
          text: "Message delivery failed right now. Please open your email app or copy your message below.",
        });
      } finally {
        submittingRef.current = false;
        setSubmitting(false);
      }
      return;
    }

    // No backend endpoint configured: never fake delivery; guide user to mailto or copy.
    setStatus({
      type: "ready",
      text: `Message validated! No backend form endpoint is configured—click "Open in Email App" to send to ${profile.email}, or copy the message below.`,
    });
  };

  return (
    <section className="content-section contact-section" id="contact">
      <div className="section-title">
        <p className="section-eyebrow">LET’S CONNECT</p>
        <h2>Open to internships, projects &amp; conversations.</h2>
        <p className="section-description">
          Reach out about software engineering opportunities, collaborative builds, or computer
          science discussions.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-cards-col">
          <m.a
            href={`mailto:${profile.email}`}
            className="contact-link paper-card"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={UI_SPRING}
          >
            <Mail size={21} />
            <span>
              <strong>Personal Email</strong>
              <small>{profile.email}</small>
            </span>
            <ArrowUpRight size={17} />
          </m.a>

          <m.a
            href={`mailto:${profile.collegeEmail}`}
            className="contact-link paper-card"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={UI_SPRING}
          >
            <Mail size={21} />
            <span>
              <strong>College Email (IIIT Allahabad)</strong>
              <small>{profile.collegeEmail}</small>
            </span>
            <ArrowUpRight size={17} />
          </m.a>

          <m.a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="contact-link paper-card"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={UI_SPRING}
          >
            <Phone size={21} />
            <span>
              <strong>Phone</strong>
              <small>{profile.phone}</small>
            </span>
            <ArrowUpRight size={17} />
          </m.a>

          <m.a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="contact-link paper-card"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={UI_SPRING}
          >
            <Github size={21} />
            <span>
              <strong>GitHub</strong>
              <small>github.com/Abhay-1355r</small>
            </span>
            <ArrowUpRight size={17} />
          </m.a>

          <m.a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-link paper-card"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={UI_SPRING}
          >
            <Linkedin size={21} />
            <span>
              <strong>LinkedIn</strong>
              <small>linkedin.com/in/abhay-pratap-singh-265a31244</small>
            </span>
            <ArrowUpRight size={17} />
          </m.a>

          <p className="contact-honesty-tip">
            <Info size={14} aria-hidden="true" />
            <span>
              All email, phone, GitHub, and LinkedIn links are live. You can also use the form to
              compose and open a pre-filled email.
            </span>
          </p>
        </div>

        <form className="contact-form paper-card" onSubmit={handleSubmit} noValidate>
          <div className="form-heading">
            <h3>{hasEndpoint ? "Send a message" : "Compose a message"}</h3>
            <p>
              {hasEndpoint
                ? "All fields required. Validated client-side before sending."
                : "Validated client-side. Prepares a pre-filled email or copyable message."}
            </p>
          </div>

          <div className="form-row-two">
            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
              />
              {errors.name && (
                <span className="field-error" id="contact-name-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@domain.com"
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
              />
              {errors.email && (
                <span className="field-error" id="contact-email-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Internship opportunity / Project collaboration"
              value={values.subject}
              onChange={handleChange}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            />
            {errors.subject && (
              <span className="field-error" id="contact-subject-error" role="alert">
                {errors.subject}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">
              Message
              <span className="char-count">{values.message.trim().length} / 15+ chars</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows="4"
              placeholder="Hi Abhay, I’d like to connect regarding..."
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
            />
            {errors.message && (
              <span className="field-error" id="contact-message-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>

          <div className="form-actions">
            <m.button
              type="submit"
              className="paper-button paper-button-primary"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={TAP_SPRING}
              disabled={submitting}
            >
              <Send size={15} />
              {submitting ? "Sending..." : hasEndpoint ? "Send message" : "Prepare email"}
            </m.button>
            {(status.type === "ready" || status.type === "error") && lastFormattedMessage && (
              <>
                <m.a
                  className="paper-button paper-button-outline"
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(values.subject.trim() || "Portfolio inquiry")}&body=${encodeURIComponent(lastFormattedMessage)}`}
                  whileTap={{ scale: 0.96 }}
                  transition={TAP_SPRING}
                >
                  <Mail size={15} /> Open in Email App
                </m.a>
                <m.button
                  type="button"
                  className="paper-button paper-button-outline"
                  onClick={handleCopy}
                  whileTap={{ scale: 0.96 }}
                  transition={TAP_SPRING}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied!" : "Copy message"}
                </m.button>
              </>
            )}
          </div>

          {status.type !== "idle" && (
            <div
              className={`form-feedback form-feedback-${status.type}`}
              role="status"
              aria-live="polite"
            >
              {status.type === "error" ? (
                <AlertCircle size={16} aria-hidden="true" />
              ) : (
                <CheckCircle2 size={16} aria-hidden="true" />
              )}
              <span>{status.text}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
