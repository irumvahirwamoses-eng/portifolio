import { z } from 'zod';

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  subject: z.enum(['Project collaboration', 'Full-time role', 'Freelance work', 'Just saying hello']),
  message: z.string().trim().min(20).max(2000),
  website: z.string().max(0).optional(),
});

const recent = new Map<string, number[]>();

function json(res: any, status: number, body: unknown) {
  res.status(status);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.json(body);
}

export default async function handler(req: any, res: any) {
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    json(res, 405, { error: 'Method not allowed' });
    return;
  }

  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() ?? 'unknown';
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000);
  if (hits.length >= 4) {
    json(res, 429, { error: 'Too many messages. Please try again later.' });
    return;
  }
  hits.push(now);
  recent.set(ip, hits);

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    json(res, 422, { error: 'Invalid form data', issues: parsed.error.flatten().fieldErrors });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    json(res, 503, { error: 'Email delivery is not configured' });
    return;
  }

  const { name, email, subject, message } = parsed.data;
  const to = process.env.CONTACT_TO_EMAIL ?? 'irumvahirwamoses001@gmail.com';

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject} — ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!response.ok) throw new Error(`Resend responded with ${response.status}`);
    json(res, 200, { ok: true });
  } catch {
    json(res, 502, { error: 'Could not deliver message' });
  }
}
