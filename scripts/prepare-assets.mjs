import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import PDFDocument from 'pdfkit';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(root, 'assets', 'screenshots');
const outputDir = path.join(root, 'public', 'images', 'projects');
const profileDir = path.join(root, 'public', 'images', 'profile');
const profileSource = path.join(outputDir, 'my_profile.jpg');
const cvDir = path.join(root, 'public', 'cv');

await fs.mkdir(outputDir, { recursive: true });
await fs.mkdir(profileDir, { recursive: true });
await fs.mkdir(cvDir, { recursive: true });

for (const file of (await fs.readdir(sourceDir)).filter((f) => f.endsWith('.png'))) {
  const name = path.basename(file, '.png');
  const input = path.join(sourceDir, file);
  await sharp(input)
    .resize({ width: 1440, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(outputDir, `${name}.webp`));
  await sharp(input)
    .resize({ width: 24, withoutEnlargement: true })
    .webp({ quality: 45 })
    .toFile(path.join(outputDir, `${name}-tiny.webp`));
  const meta = await sharp(path.join(outputDir, `${name}.webp`)).metadata();
  const size = (await fs.stat(path.join(outputDir, `${name}.webp`))).size;
  console.log(`${name}.webp  ${meta.width}x${meta.height}  ${(size / 1024).toFixed(1)} KB`);
}

if (await fs.stat(profileSource).catch(() => null)) {
  const avatar = await sharp(profileSource)
    .resize({ width: 512, height: 512, fit: 'cover', position: sharp.strategy.attention })
    .webp({ quality: 88, effort: 6 })
    .toBuffer();

  await fs.writeFile(path.join(profileDir, 'avatar.webp'), avatar);
  await sharp(avatar).resize(32, 32).png({ compressionLevel: 9 }).toFile(path.join(profileDir, 'favicon-32.png'));
  await sharp(avatar).resize(64, 64).png({ compressionLevel: 9 }).toFile(path.join(profileDir, 'favicon-64.png'));
  await sharp(avatar).resize(180, 180).png({ compressionLevel: 9 }).toFile(path.join(profileDir, 'apple-touch-icon.png'));
  await sharp(profileSource)
    .resize({ width: 1920, height: 1080, fit: 'cover', position: sharp.strategy.attention })
    .webp({ quality: 68, effort: 6 })
    .toFile(path.join(profileDir, 'hero-bg.webp'));
  console.log('profile/ avatar + favicon + background generated');
}

const doc = new PDFDocument({ size: 'A4', margin: 0, info: {
  Title: 'Irumva Hirwa Moses — Full-Stack Developer CV',
  Author: 'Irumva Hirwa Moses',
  Subject: 'Curriculum Vitae',
  Keywords: 'Full-Stack Developer, React, Node.js, TypeScript, SaaS',
} });
const stream = (await fs.open(path.join(cvDir, 'irumva-hirwa-moses-cv.pdf'), 'w')).createWriteStream();
doc.pipe(stream);

const INK = '#101114';
const SURFACE = '#191C22';
const LIME = '#C5F467';
const WHITE = '#F5F5F5';
const GRAY = '#858B98';
const MUTED = '#5C626E';
const left = 48;
const width = 595 - left * 2;

doc.rect(0, 0, 595, 196).fill(SURFACE);
doc.rect(0, 196, 595, 4).fill(LIME);

doc.fillColor(LIME).font('Helvetica-Bold').fontSize(9).text('CURRICULUM VITAE  /  2026', left, 42, { characterSpacing: 2 });
doc.fillColor(WHITE).font('Helvetica-Bold').fontSize(31).text('IRUMVA HIRWA', left, 68, { characterSpacing: -0.4 });
doc.fillColor(WHITE).font('Helvetica-Bold').fontSize(31).text('MOSES', left, 105, { characterSpacing: -0.4 });
doc.fillColor(LIME).font('Helvetica').fontSize(11).text('Full-Stack Developer  ·  React · Node.js · TypeScript', left, 150);

doc.fillColor(WHITE).font('Helvetica').fontSize(8.4);
doc.text('irumvahirwamoses001@gmail.com', left, 222);
doc.text('+250 791 786 933', left, 237);
doc.text('github.com/irumvahirwamoses-eng', 235, 222);
doc.text('linkedin.com/in/irumva-hirwa-moses-0032b8403', 235, 237);
doc.moveTo(left, 256).lineTo(595 - left, 256).strokeColor('#E2E4E8').lineWidth(1).stroke();

let y = 276;
const heading = (label) => {
  doc.fillColor(LIME).rect(left, y - 2, 3, 11);
  doc.fillColor(INK).font('Helvetica-Bold').fontSize(10.5).text(label.toUpperCase(), left + 12, y, { characterSpacing: 1.1 });
  y += 22;
};
const body = (text, size = 9.2, gap = 14) => {
  doc.fillColor(MUTED).font('Helvetica').fontSize(size).text(text, left, y, { width, lineGap: 3.5 });
  y = doc.y + gap;
};
const row = (title, detail, url) => {
  doc.fillColor(INK).font('Helvetica-Bold').fontSize(9.6).text(title, left, y, { continued: true });
  doc.fillColor(GRAY).font('Helvetica').fontSize(8.6).text('   ' + detail);
  if (url) doc.link(left, y, width, 12, url);
  y = doc.y + 8;
};

heading('Profile');
body('Full-Stack Developer with 1–2 years of hands-on experience designing, building and shipping production web applications. Focused on reliable systems, clear interfaces and end-to-end ownership — from database design and REST APIs to responsive React interfaces and cloud deployment on Vercel and Render.');

heading('Core stack');
doc.fillColor(MUTED).font('Helvetica').fontSize(9.2);
doc.text('HTML · CSS · Tailwind CSS · JavaScript · TypeScript · React · Next.js · PHP · Node.js · Express · RESTful APIs · MySQL · MongoDB · Git', left, y, { width, lineGap: 4 });
y = doc.y + 16;
doc.fillColor(GRAY).font('Helvetica').fontSize(8.6).text('Deployment & tooling: Vercel, Render, Git, Postman, MongoDB Compass', left, y, { width });
y = doc.y + 18;

heading('Selected work');
row('Isomero', 'Library management SaaS — live on Vercel', 'https://isomero-app.vercel.app');
row('Bika', 'School computer management system — live on Vercel', 'https://bika-app.vercel.app');
row('Printinga', 'School printing activity management — live on Render', 'https://printinga.onrender.com');
row('Wchat', 'Group-based chat application built around Circles — live on Vercel', 'https://wchat-site.vercel.app');
row('Korana', 'Student collaboration and idea-sharing platform', 'https://korana.onrender.app');
y += 6;

heading('Certification');
row('Sixcode.rw — Verified Software Developer', 'Approved certificate and badge, Full-Stack track', 'https://sixcode.rw');
y += 6;

heading('Education & professional development');
body('Focused study in programming, web application development, databases, software engineering principles and modern development technologies. Independently expanding knowledge across full-stack development, cloud technologies, system architecture and modern software engineering practices.');

heading('Elsewhere');
doc.fillColor(MUTED).font('Helvetica').fontSize(9.2)
  .text('github.com/irumvahirwamoses-eng   ·   x.com/Irumvahirwxuhu   ·   Instagram: i.r.u.m.v.a.m.o.s.e.s   ·   Facebook: Irumva Hirwa Moses   ·   WhatsApp: +250 791 786 933', left, y, { width, lineGap: 4 });

doc.fillColor(GRAY).font('Helvetica').fontSize(8).text('Available for full-stack roles and product collaborations.', left, 806, { width, align: 'center' });
doc.end();
await new Promise((resolve) => stream.on('finish', resolve));
console.log('cv/irumva-hirwa-moses-cv.pdf generated');
