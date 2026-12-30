import { contactEmailHtml, contactEmailText } from "@/lib/contact-email";
import { site } from "@/lib/site";

/**
 * Contact delivery.
 *
 * The form used to be a `mailto:` hand-off and nothing else, which meant a
 * message only ever reached me if the visitor happened to have a mail client
 * configured *and* then pressed send inside it. On a desktop with no mail app —
 * anyone living in Gmail on the web — pressing Send did nothing at all, and the
 * page cheerfully said the draft was on its way. Silent on both ends.
 *
 * So the form posts here first. If delivery is configured this sends the
 * message and the visitor gets a real confirmation; if it is not, this replies
 * `unconfigured` and the client falls back to the old `mailto:` behaviour. The
 * fallback means the form is never *worse* than it was, whatever the state of
 * the key.
 *
 * Nothing is stored. The message is passed to the mail provider and forgotten,
 * and the body is never written to logs.
 */

/** Set `RESEND_API_KEY` as a Worker secret to turn real delivery on. */
const API = "https://api.resend.com/emails";

/**
 * Must be an address on a domain verified in Resend. Until `jaimeyee.online` is
 * verified there, Resend's shared `onboarding@resend.dev` sender works and can
 * deliver to the account owner's own address, which is exactly this case.
 */
const DEFAULT_FROM = "Portfolio contact <onboarding@resend.dev>";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = { name: 100, email: 200, topic: 120, message: 5000 } as const;

type Payload = {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
  /** Honeypot: a real person never fills this, since it is hidden from them. */
  company?: unknown;
};

const asString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: Request) {
  let payload: Payload;

  try {
    payload = (await request.json()) as Payload;
  } catch {
    return Response.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  // A filled honeypot is a bot. Answer 200 so it learns nothing from the
  // difference, but send nothing.
  if (asString(payload.company).length > 0) {
    return Response.json({ ok: true });
  }

  const name = asString(payload.name);
  const email = asString(payload.email);
  const topic = asString(payload.topic) || "Something else";
  const message = asString(payload.message);

  const invalid =
    !name ||
    name.length > LIMITS.name ||
    !email ||
    email.length > LIMITS.email ||
    !EMAIL_PATTERN.test(email) ||
    topic.length > LIMITS.topic ||
    !message ||
    message.length > LIMITS.message;

  if (invalid) {
    return Response.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;

  // No key: the client falls back to opening the visitor's mail app, so this is
  // a normal state rather than an error worth alarming anyone about.
  if (!key) {
    return Response.json({ ok: false, reason: "unconfigured" }, { status: 503 });
  }

  const content = { name, email, topic, message, siteUrl: site.url };

  try {
    const response = await fetch(API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_FROM,
        to: [site.email],
        // Replying goes straight back to the sender rather than to the relay.
        reply_to: email,
        subject: `${topic} — ${name}`,
        html: contactEmailHtml(content),
        // For mail clients that do not show HTML.
        text: contactEmailText(content),
      }),
    });

    if (!response.ok) {
      // Status only. The body can echo the message back, and this must not end
      // up in a log line.
      console.error(`Contact delivery failed: ${response.status}`);
      return Response.json({ ok: false, reason: "failed" }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, reason: "failed" }, { status: 502 });
  }
}
