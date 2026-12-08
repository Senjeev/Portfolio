import { useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy, FiDownload, FiGithub, FiLinkedin, FiMapPin, FiPhone } from "react-icons/fi";
import { profile } from "../../data/profile";
import { copyText } from "../../lib/clipboard";
import { sendContact, validateContact } from "../../lib/contact";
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
    <form noValidate onSubmit={submit} className="space-y-5" aria-describedby="form-status">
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
    const timer = setTimeout(() => setCopied(false), 2000);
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
    <Section id="contact" title="Contact" intro="Have a role, a project or a question? Email me or send a message here.">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        <Reveal>
          <p className="text-muted">Email</p>
          <a ref={emailRef} href={`mailto:${profile.email}`} className="heading link underline-draw mt-1 inline-block text-[clamp(1.3rem,2.6vw,1.75rem)] no-underline [overflow-wrap:anywhere]">
            {profile.email}
          </a>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={copyEmail} className="btn-quiet" aria-live="polite">
              {copied ? <FiCheck aria-hidden="true" className="text-ok" /> : <FiCopy aria-hidden="true" />}
              {copied ? "Email copied" : "Copy email"}
            </button>
            {manual && <span role="status" className="self-center text-[0.95rem] text-muted">Press Ctrl+C to copy the selected address.</span>}
            <a href={profile.resume} download className="btn-quiet">
              <FiDownload aria-hidden="true" /> Download resume
            </a>
          </div>

          <ul className="mt-10 divide-y divide-rule border-y border-rule">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex items-center gap-4 py-3.5">
                <Icon aria-hidden="true" className="shrink-0 text-muted" size={18} />
                <span className="w-20 shrink-0 text-muted">{label}</span>
                {href ? (
                  <a
                    href={href}
                    className="link min-w-0 truncate"
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {value}
                  </a>
                ) : (
                  <span>{value}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal index={1} className="rounded-2xl border border-rule bg-surface p-6 sm:p-8">
          <h3 className="heading text-[1.6rem]">Send a message</h3>
          <p className="mb-6 mt-1 text-muted">It goes straight to my inbox.</p>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
