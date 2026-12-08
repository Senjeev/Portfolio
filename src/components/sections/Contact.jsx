import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiGithub, FiLinkedin, FiMapPin, FiPhone } from "react-icons/fi";
import { profile } from "../../data/profile";
import { copyText } from "../../lib/clipboard";
import { CONTACT_ENDPOINT, sendContact, validateContact } from "../../lib/contact";
import { Magnetic } from "../../motion/Magnetic";
import { Reveal } from "../../motion/Reveal";
import { Section } from "../ui/Section";

const emptyForm = { name: "", email: "", message: "" };

const channels = [
  { icon: FiLinkedin, label: "LinkedIn", value: "in/senjeev-g77", href: profile.links.linkedin, external: true },
  { icon: FiGithub, label: "GitHub", value: "Senjeev", href: profile.links.github, external: true },
  { icon: FiPhone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: FiMapPin, label: "Location", value: profile.location },
];

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (status === "sent" || status === "failed") setStatus("idle");
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      event.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    const honeypot = event.currentTarget.elements._gotcha?.value;
    setStatus("sending");
    try {
      await sendContact({ ...values, _gotcha: honeypot ?? "" });
      setValues(emptyForm);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const describedBy = (field) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form
      noValidate
      action={CONTACT_ENDPOINT}
      method="POST"
      onSubmit={submit}
      className="space-y-5"
      aria-describedby="form-status"
    >
      <Field id="name" label="Name" error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={update}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name")}
          className="field"
        />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("email")}
          className="field"
        />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          className="field resize-y"
        />
      </Field>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-70">
          {status === "sending" ? "Sending message…" : "Send message"}
        </button>
        <p id="form-status" role="status" className="text-[0.95rem]">
          {status === "sent" && (
            <span className="flex items-center gap-1.5 text-ok">
              <FiCheck aria-hidden="true" /> Message sent. I&apos;ll reply to your email.
            </span>
          )}
          {status === "failed" && (
            <span className="text-danger">
              The message didn&apos;t send. Check your connection and try again, or email me directly.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState(false);
  const emailRef = useRef(null);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    const result = await copyText(profile.email);
    if (result === "copied") {
      setManual(false);
      setCopied(true);
      return;
    }
    // Clipboard is blocked: select the address so Ctrl+C / Cmd+C works.
    const node = emailRef.current;
    if (node) {
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    setManual(true);
  };

  return (
    <Section
      id="contact"
      title="Have a role or a project in mind?"
      intro="Email me or send a message here."
      layout="stacked"
    >
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <Reveal>
          <p className="text-muted">Email</p>
          <Magnetic
            href={`mailto:${profile.email}`}
            max={6}
            strength={0.12}
            className="link-plain t-h3 mt-1 inline-block text-[clamp(1.4rem,3vw,2.1rem)] [overflow-wrap:anywhere]"
          >
            <span ref={emailRef} className="underline-draw">
              {profile.email}
            </span>
          </Magnetic>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={copyEmail} className="btn-quiet" aria-live="polite">
              {copied ? <FiCheck aria-hidden="true" className="check-pop text-ok" /> : <FiCopy aria-hidden="true" />}
              {copied ? "Email copied" : "Copy email"}
            </button>
            <Magnetic href={profile.resume} download className="btn-quiet">
              <FiDownload aria-hidden="true" /> Download resume
            </Magnetic>
          </div>
          {manual && (
            <p role="status" className="t-small mt-3 text-muted">
              Press Ctrl+C (Cmd+C on Mac) to copy the selected address.
            </p>
          )}

          <ul className="mt-10 divide-y divide-rule border-y border-rule">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex items-center gap-4 py-3.5">
                <Icon aria-hidden="true" className="shrink-0 text-muted" size={18} />
                <span className="w-20 shrink-0 text-muted">{label}</span>
                {href ? (
                  <a
                    href={href}
                    className="link group inline-flex min-w-0 items-center gap-1.5"
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    <span className="truncate">{value}</span>
                    {external && <FiArrowUpRight aria-hidden="true" className="nudge-up shrink-0" size={15} />}
                  </a>
                ) : (
                  <span>{value}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal index={1} className="card p-6 sm:p-8">
          <h3 className="t-h3">Send a message</h3>
          <p className="mb-6 mt-1 text-muted">It goes straight to my inbox.</p>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
