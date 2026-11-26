import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { posts } from '@/data/posts';

interface Intent {
  keywords: string[];
  answer: string;
}

const intents: Intent[] = [
  {
    keywords: ['who', 'about', 'background', 'who are you', 'yourself'],
    answer: `I'm ${profile.name}, a ${profile.role.toLowerCase()} with 1–2 years of experience. I build production web apps end to end — data model, REST API, interface and deployment. ${profile.bio[1]}`,
  },
  {
    keywords: ['project', 'work', 'built', 'portfolio', 'app', 'application'],
    answer: `There are five live products: ${projects.filter((p) => p.featured).map((p) => `${p.name} (${p.tagline.toLowerCase()})`).join('; ')}. Ask me about any one by name for more detail, or open the Work section for case studies.`,
  },
  {
    keywords: ['isomero', 'library'],
    answer: `Isomero is a library management SaaS for cataloguing books, members, lending and returns. It uses a React client, an Express REST API and MongoDB, with the client deployed on Vercel. It is currently in use.`,
  },
  {
    keywords: ['bika', 'computer', 'pc'],
    answer: `Bika manages school computer labs: device inventory, assignments, maintenance and availability. It has a React client and a separate Node/Express API, with the client live on Vercel.`,
  },
  {
    keywords: ['printinga', 'printing', 'print'],
    answer: `Printinga is a school printing workflow tool built with TypeScript. It tracks requests through submitted → printing → ready → completed and runs on Render. It is currently in use.`,
  },
  {
    keywords: ['wchat', 'chat', 'circle'],
    answer: `Wchat is a group-based social network organised around Circles — focused spaces for classes, teams and communities. The React client is live on Vercel with a Node API behind it.`,
  },
  {
    keywords: ['korana', 'collaborat', 'student', 'idea'],
    answer: `Korana is a collaboration platform where students share ideas and discuss them in threads. It uses React, Express and MongoDB, deployed on Render, and is currently in use.`,
  },
  {
    keywords: ['skill', 'tech', 'stack', 'know', 'language', 'framework'],
    answer: `Core stack: ${profile.stackSummary.join(', ')}. Deployment and tooling: Vercel, Render, Git and Postman. The Toolkit section breaks these down by category.`,
  },
  {
    keywords: ['experience', 'role', 'job', 'hire', 'year'],
    answer: `${profile.experience[0].role} at ${profile.experience[0].org} (${profile.experience[0].period}). 1–2 years of hands-on product work, with end-to-end ownership of five live systems.`,
  },
  {
    keywords: ['education', 'study', 'learn', 'degree', 'school'],
    answer: `Focused study in programming, web application development, databases, software engineering principles and modern technologies — plus ongoing self-directed work in cloud, architecture and full-stack practices.`,
  },
  {
    keywords: ['certif', 'badge', 'sixcode', 'verified'],
    answer: `I hold a Verified Software Developer certificate and badge from Sixcode.rw on the full-stack track. You can see it in the Experience section.`,
  },
  {
    keywords: ['contact', 'email', 'reach', 'whatsapp', 'phone', 'talk', 'hire me'],
    answer: `Best ways to reach me: ${profile.email} · WhatsApp ${profile.phone} · ${profile.socials[0].href}. I'm ${profile.availability.toLowerCase()}.`,
  },
  {
    keywords: ['github', 'repo', 'open source', 'contribution', 'star'],
    answer: `My GitHub is ${profile.socials[0].href} with 15 public repositories. The GitHub section pulls live repository and activity data from the public API.`,
  },
  {
    keywords: ['cv', 'resume', 'download'],
    answer: `You can download the one-page PDF CV from the hero section, or open it directly at ${profile.cvUrl}.`,
  },
  {
    keywords: ['blog', 'article', 'write', 'post'],
    answer: `I write about architecture, APIs, React performance and interface craft. Recent pieces include “${posts[0].title}” and “${posts[4].title}”. The Writing section is searchable.`,
  },
  {
    keywords: ['architecture', 'system', 'design', 'scale'],
    answer: `The Architecture Explorer breaks down Isomero, Printinga, Wchat and Korana into layers — client, edge, API, data and deploy. It shows how responsibilities are separated in each product.`,
  },
  {
    keywords: ['terminal', 'command', 'keyboard', 'shortcut'],
    answer: `Press Ctrl+K (or ⌘K) to open the command palette. The interactive terminal understands commands like help, projects, open isomero, skills, theme and contact.`,
  },
  {
    keywords: ['price', 'cost', 'rate', 'salary'],
    answer: `I don't publish rates here. Send a short brief through the contact form and we can discuss scope, timeline and expectations.`,
  },
];

const fallback =
  'I can help with projects, skills, experience, education, certifications, contact details, architecture, writing and keyboard shortcuts. Try asking “what did you build?” or “how can I contact you?”.';

export function getLocalAnswer(question: string) {
  const normalized = question.toLowerCase();
  let best: { score: number; answer: string } = { score: 0, answer: fallback };

  for (const intent of intents) {
    const score = intent.keywords.reduce((total, keyword) => total + (normalized.includes(keyword) ? keyword.length : 0), 0);
    if (score > best.score) best = { score, answer: intent.answer };
  }

  return best.answer;
}
