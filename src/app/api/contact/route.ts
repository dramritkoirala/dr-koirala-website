import { NextRequest, NextResponse } from 'next/server';

// Basic spam-resistant contact handler. To send real email, plug in Resend, SendGrid,
// Postmark or similar inside the `// SEND EMAIL HERE` block below.

export const runtime = 'nodejs';

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  reason: string;
  message: string;
  // Honeypot field — should remain empty for real submissions
  website?: string;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields
  if (body.website && body.website.length > 0) {
    return NextResponse.json({ ok: true }); // silently accept
  }

  // Validation
  const required: (keyof ContactPayload)[] = ['name', 'email', 'subject', 'reason', 'message'];
  for (const field of required) {
    if (!body[field] || String(body[field]).trim().length === 0) {
      return NextResponse.json(
        { ok: false, error: `Missing required field: ${field}` },
        { status: 400 }
      );
    }
  }

  if (!isValidEmail(body.email)) {
    return NextResponse.json({ ok: false, error: 'Invalid email address' }, { status: 400 });
  }

  if (body.message.length > 5000) {
    return NextResponse.json({ ok: false, error: 'Message too long' }, { status: 400 });
  }

  // SEND EMAIL HERE
  // Example with Resend (uncomment and add your API key as RESEND_API_KEY):
  //
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: 'contact@dramritkoirala.com',
  //   to: 'office@dramritkoirala.com',
  //   subject: `[${body.reason}] ${body.subject}`,
  //   reply_to: body.email,
  //   text: `From: ${body.name} <${body.email}>\nPhone: ${body.phone ?? '-'}\n\n${body.message}`,
  // });

  console.log('[contact form submission]', {
    name: body.name,
    email: body.email,
    reason: body.reason,
    subject: body.subject,
  });

  return NextResponse.json({ ok: true });
}
