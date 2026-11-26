const systemPrompt = `You are the portfolio assistant for Irumva Hirwa Moses, a full-stack developer with 1-2 years of experience. Answer briefly and accurately, grounding answers in these facts:
- Role: Full-Stack Developer. Stack: HTML, CSS, Tailwind CSS, JavaScript, TypeScript, React, Next.js, PHP, Node.js, Express, REST APIs, MySQL, MongoDB, Git. Hosting: Vercel, Render.
- Live products: Isomero (library management SaaS), Bika (school computer management), Printinga (school printing workflow), Wchat (Circle-based group chat), Korana (student idea collaboration).
- GitHub: github.com/irumvahirwamoses-eng, 15 public repositories.
- Certification: Verified Software Developer from Sixcode.rw, full-stack track.
- Education focus: programming, web application development, databases, software engineering principles; ongoing professional development in cloud and system architecture.
- Contact: irumvahirwamoses001@gmail.com, WhatsApp +250791786933.
If asked about something not in these facts, say you don't know and point to the contact form. Keep replies under 90 words.`;

function json(res: any, status: number, body: unknown) {
  res.status(status);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.json(body);
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    json(res, 405, { error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    json(res, 501, { error: 'AI provider not configured' });
    return;
  }

  const question = typeof req.body?.question === 'string' ? req.body.question.slice(0, 300) : '';
  if (!question.trim()) {
    json(res, 422, { error: 'Question is required' });
    return;
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
        max_tokens: 180,
        temperature: 0.4,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: question },
        ],
      }),
    });

    if (!response.ok) throw new Error(`OpenAI responded with ${response.status}`);
    const data = await response.json();
    json(res, 200, { answer: data.choices?.[0]?.message?.content ?? '' });
  } catch {
    json(res, 502, { error: 'Assistant unavailable' });
  }
}
