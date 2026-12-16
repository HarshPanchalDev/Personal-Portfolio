import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations";

export const runtime = "nodejs";

// ---------------------------------------------------------------------------
// Best-effort in-memory rate limit (per server instance). Good enough to stop
// casual abuse on a portfolio; swap for Upstash/Vercel KV if you need global limits.
// ---------------------------------------------------------------------------
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_REQUESTS;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

export async function POST(req: NextRequest) {
  // Same-origin only.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return json({ ok: false, error: "Forbidden" }, 403);
  }

  if (Number(req.headers.get("content-length") ?? 0) > 16_000) {
    return json({ ok: false, error: "Message too large." }, 413);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const raw = (body ?? {}) as Record<string, unknown>;
  // Spam heuristics: honeypot filled, or submitted faster than a human could type.
  const elapsed = Number(raw.elapsedMs ?? 0);
  if ((typeof raw.company === "string" && raw.company.length > 0) || elapsed < 2500) {
    return json({ ok: true }); // pretend success; drop silently
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return json({ ok: false, error: "Please check the form fields.", issues: parsed.error.flatten().fieldErrors }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_EMAIL is not configured");
    return json({ ok: false, code: "not_configured", error: "The contact form is not configured yet." }, 503);
  }

  const { name, email, subject, message } = parsed.data;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Portfolio: ${subject}`,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#0b0d12">
          <h2 style="margin:0 0 12px">New message from your portfolio</h2>
          <p style="margin:0"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:0"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <div style="white-space:pre-wrap;padding:16px;border-radius:8px;background:#f2f4f7">${escapeHtml(message)}</div>
        </div>`,
    });

    if (error) {
      console.error("[contact] Resend error:", error.message);
      return json({ ok: false, error: "Your message couldn't be sent. Please try again later." }, 502);
    }
    return json({ ok: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return json({ ok: false, error: "Something went wrong. Please try again later." }, 500);
  }
}
