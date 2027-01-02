"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { Check, CircleAlert, Send } from "lucide-react";
import clsx from "clsx";
import { site } from "@/lib/site";
import { Button } from "./ui";

type Field = "name" | "email" | "topic" | "message";
type Errors = Partial<Record<Field, string>>;

// Routing the enquiry by lane means the subject line already says what kind of
// work it is, before the message is even read.
const TOPICS = [
  {
    id: "developer",
    value: "Developer role or internship",
    label: "Developer role",
    hint: "What is the role, and when would it start?",
  },
  {
    id: "design",
    value: "Design work",
    label: "Design work",
    hint: "What do you need designed, and by when?",
  },
  {
    id: "va",
    value: "Virtual assistant work",
    label: "Virtual assistant",
    hint: "Which tasks do you need help with, and how many hours a week?",
  },
  { id: "other", value: "Something else", label: "Something else", hint: "What's on your mind?" },
];

/** Matches the limits in the /api/contact route. */
const LIMITS = { name: 100, email: 200, message: 5000 } as const;

const EMPTY = { name: "", email: "", topic: TOPICS[0].value, message: "" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) errors.name = "Add your name so I know who I'm replying to.";
  if (!values.email.trim()) errors.email = "I'll need an email address to reply to.";
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = "That address doesn't look right — check for a typo.";
  if (!values.message.trim()) errors.message = "Tell me a bit about what you need.";

  return errors;
}

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-[15px] text-foreground transition-colors duration-200 placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/20";

const invalidClass =
  "border-red-600 focus:border-red-600 focus:ring-red-600/20 dark:border-red-400 dark:focus:border-red-400";

/**
 * What the page that linked here already knows, from its contact link:
 * `?topic=design&piece=dreamy-buko`. Only a known topic and a plain slug are
 * used, so a crafted link cannot put its own words in the message.
 */
function startingPoint() {
  const params = new URLSearchParams(window.location.search);
  const topic = TOPICS.find((option) => option.id === params.get("topic"))?.value;
  const piece = params.get("piece") ?? "";
  const message = /^[a-z0-9-]{1,80}$/.test(piece)
    ? `I'd like something similar to this piece: ${site.url}/design/${piece}\n\n`
    : "";
  return { topic, message };
}

/** The plain-text message, shared by the mail draft and the copy button. */
function composeBody(values: Record<Field, string>) {
  return [values.message.trim(), "", "—", values.name.trim(), values.email.trim()].join("\n");
}

function mailtoHref(values: Record<Field, string>) {
  const subject = `${values.topic} — ${values.name.trim()}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(composeBody(values))}`;
}

/**
 * `sent`     — the server delivered it. The only state allowed to say so.
 * `failed`   — the send did not go through. The message stays in the form, to
 *              try again.
 * `fallback` — delivery is not set up, so the visitor's mail app is opened.
 */
type Status = "idle" | "sending" | "sent" | "failed" | "fallback";

const noopSubscribe = () => () => {};

export function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  // Hidden from people, irresistible to bots. Submitted as `company`.
  const [honeypot, setHoneypot] = useState("");
  const sentRef = useRef<HTMLHeadingElement>(null);
  // False until the page's scripts take over. Sending before then would be a
  // plain browser submit: the page reloads and the message lands in the URL.
  const ready = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const formRef = useRef<HTMLFormElement>(null);

  // Anything typed before the scripts loaded is only in the page, not in state,
  // and the next render would wipe it. Copy it into state first.
  useLayoutEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const typed = new FormData(form);
    const start = startingPoint();
    setValues((current) => ({
      name: String(typed.get("name") ?? current.name),
      email: String(typed.get("email") ?? current.email),
      topic: start.topic ?? String(typed.get("topic") ?? current.topic),
      message: String(typed.get("message") || start.message || current.message),
    }));
  }, []);

  // The form is gone once the message is sent, so focus moves to what replaced it.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const hint = TOPICS.find((topic) => topic.value === values.topic)?.hint;
  const remaining = LIMITS.message - values.message.length;

  const set = (field: Field) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first thing that needs fixing.
      const first = (["name", "email", "message"] as Field[]).find((f) => found[f]);
      if (first) document.getElementById(first)?.focus();
      return;
    }

    setStatus("sending");
    setCopied(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot }),
        signal: AbortSignal.timeout(20_000),
      });

      if (response.ok) {
        setStatus("sent");
        return;
      }

      const result = (await response.json().catch(() => null)) as { reason?: string } | null;

      /*
        No delivery key, so hand the message to the visitor's own mail app. That
        silently does nothing on a desktop without one, which is why the panel
        below also shows the address and a copy button.
      */
      if (result?.reason === "unconfigured") {
        setStatus("fallback");
        window.location.href = mailtoHref(values);
        return;
      }
    } catch {
      // Offline, blocked or timed out: the same outcome as a refused send.
    }

    setStatus("failed");
  }

  if (status === "sent") {
    return (
      <div className="card-surface flex h-full flex-col items-start justify-center rounded-xl p-6 md:p-10">
        <span className="grid size-11 place-items-center rounded-full bg-accent-tint text-accent">
          <Check aria-hidden strokeWidth={2} className="size-5" />
        </span>
        <h3
          ref={sentRef}
          tabIndex={-1}
          className="mt-5 font-display text-2xl font-semibold tracking-tight outline-none"
        >
          Message sent
        </h3>
        <p className="prose-measure mt-2 text-[15px] leading-relaxed text-muted">
          Thanks, {values.name.trim()}. It&apos;s in my inbox, and I&apos;ll reply to{" "}
          <span className="break-all text-foreground">{values.email.trim()}</span>.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-7"
          onClick={() => {
            setValues((current) => ({ ...current, message: "" }));
            setStatus("idle");
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="card-surface relative rounded-xl p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            placeholder="Your name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={clsx(fieldClass, errors.name && invalidClass)}
          />
        </FormField>

        <FormField id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            placeholder="you@example.com"
            value={values.email}
            onChange={set("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={clsx(fieldClass, errors.email && invalidClass)}
          />
        </FormField>
      </div>

      {/* Real radio buttons, drawn as pills: every option visible, one tap. */}
      <fieldset className="mt-6">
        <legend className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          What&apos;s this about?
        </legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((topic) => (
            <label key={topic.value} className="relative">
              <input
                type="radio"
                name="topic"
                value={topic.value}
                checked={values.topic === topic.value}
                onChange={set("topic")}
                className="peer absolute inset-0 size-full opacity-0"
              />
              <span className="inline-flex h-10 items-center rounded-full border border-border px-4 text-[13.5px] text-muted transition-colors duration-200 peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-foreground peer-hover:border-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                {topic.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <FormField id="message" label="Message" error={errors.message}>
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={LIMITS.message}
            placeholder={hint}
            value={values.message}
            onChange={set("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={clsx(fieldClass, "resize-y", errors.message && invalidClass)}
          />
        </FormField>
        {/* Only worth showing once the limit is close. */}
        {remaining <= 500 ? (
          <p className="mt-2 text-right text-[12.5px] text-muted">{remaining} characters left</p>
        ) : null}
      </div>

      {/*
        Honeypot. Hidden from sight, from screen readers and from the tab order,
        so anything that fills it is automated. `-left-[9999px]` rather than
        `display:none` because some bots skip fields they cannot "see" rendered.
      */}
      <div aria-hidden className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company (leave this empty)</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={!ready || status === "sending"}>
          {status === "sending" ? "Sending…" : status === "failed" ? "Try again" : "Send message"}
          <Send aria-hidden strokeWidth={1.75} className="size-3.5" />
        </Button>

        <p aria-live="polite" className="text-[13px] text-muted">
          {status === "sending"
            ? "This only takes a moment."
            : status === "failed"
              ? "That didn't send. Your message is still here, so you can try again."
              : status === "fallback"
                ? "Opening your email app — send the draft there and it reaches me."
                : "Goes straight to my inbox."}
        </p>
      </div>

      {/*
        A message is never stranded: whenever the site could not deliver it, this
        offers the exact text to copy and the address to send it to.
      */}
      {status === "failed" || status === "fallback" ? (
        <div className="mt-5 rounded-xl border border-border bg-accent-tint/40 p-5">
          <p className="text-[13.5px] leading-relaxed text-foreground">
            {status === "failed"
              ? "If it keeps failing, copy the message and email it to"
              : "If your email app did not open, nothing is lost — copy the message and send it to"}{" "}
            <a href={`mailto:${site.email}`} className="link-underline font-medium text-accent">
              {site.email}
            </a>
            .
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(composeBody(values));
                  setCopied(true);
                } catch {
                  // Clipboard blocked (insecure context, or denied). The text is
                  // still on screen in the field above to copy by hand.
                  setCopied(false);
                }
              }}
              className="rounded-full border border-border px-4 py-2 text-[13px] font-medium transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              {copied ? "Copied" : "Copy my message"}
            </button>
            <a
              href={mailtoHref(values)}
              className="link-underline text-[13px] font-medium text-accent"
            >
              {status === "failed" ? "Open it in my email app" : "Try opening the email app again"}
            </a>
          </div>
        </div>
      ) : null}
    </form>
  );
}

function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-2 flex items-start gap-1.5 text-[12.5px] text-red-600 dark:text-red-400"
        >
          <CircleAlert aria-hidden strokeWidth={2} className="mt-px size-3.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
