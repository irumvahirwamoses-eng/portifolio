import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { ArrowUpRight, Check, LoaderCircle, Mail, MapPin, MessageSquareText, Send, ShieldCheck } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { useToast } from '@/context/ToastContext';
import { serverApiAvailable } from '@/lib/utils';

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter at least 2 characters.').max(80, 'Name is too long.'),
  email: z.string().trim().email('Enter a valid email address.'),
  subject: z.enum(['Project collaboration', 'Full-time role', 'Freelance work', 'Just saying hello']),
  message: z
    .string()
    .trim()
    .min(20, 'Tell me a little more — at least 20 characters.')
    .max(2000, 'Please keep your message under 2000 characters.'),
});

type FormValues = z.infer<typeof schema>;
type FieldName = keyof FormValues;
type Errors = Partial<Record<FieldName, string>>;

const subjects = schema.shape.subject.options;

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: 'Project collaboration',
  message: '',
};

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const update = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as FieldName;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      toast({ title: 'Check the highlighted fields', description: 'A few details need attention before sending.', variant: 'error' });
      return;
    }

    setSubmitting(true);
    let delivered = false;

    if (serverApiAvailable) {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...parsed.data, website: '' }),
        });
        delivered = response.ok;
      } catch {
        delivered = false;
      }
    }

    if (delivered) {
      toast({
        title: 'Message sent successfully',
        description: 'Thanks for reaching out — I will get back to you soon.',
        variant: 'success',
      });
      setValues(initialValues);
    } else {
      const body = [
        `Name: ${parsed.data.name}`,
        `Email: ${parsed.data.email}`,
        `Subject: ${parsed.data.subject}`,
        '',
        parsed.data.message,
      ].join('\n');
      const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`[Portfolio] ${parsed.data.subject}`)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      toast({
        title: 'Email draft opened',
        description: 'Send the prepared draft to reach me — the form service is not configured here.',
        variant: 'info',
      });
    }

    setSubmitting(false);
  };

  const fieldClass = (field: FieldName) => `field__input${errors[field] ? ' field__input--error' : ''}`;

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          eyebrow="08 / Contact"
          title={
            <span id="contact-title">
              Have something in mind? <span className="text-accent">Let&apos;s talk.</span>
            </span>
          }
          description="Open to full-time roles, product collaborations and ambitious side projects."
        />

        <div className="contact__layout">
          <div className="contact__info">
            <div className="contact__intro card-surface">
              <span className="pulse-dot" aria-hidden="true" />
              <strong>{profile.availability}</strong>
              <p>
                Tell me what you are building, what needs fixing, or where you need an extra engineer. I usually reply within a couple of days.
              </p>
            </div>

            <div className="contact__details card-surface">
              <a href={`mailto:${profile.email}`}>
                <span className="contact__detail-icon"><Mail size={17} aria-hidden="true" /></span>
                <span><small>Email</small>{profile.email}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={`https://wa.me/${profile.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer">
                <span className="contact__detail-icon"><MessageSquareText size={17} aria-hidden="true" /></span>
                <span><small>WhatsApp</small>{profile.phone}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <div>
                <span className="contact__detail-icon"><MapPin size={17} aria-hidden="true" /></span>
                <span><small>Location</small>{profile.location}</span>
              </div>
            </div>

            <div className="contact__socials card-surface">
              <span className="mini-label">Elsewhere</span>
              <div>
                {profile.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <SocialIcon name={social.icon} size={17} />
                  </a>
                ))}
              </div>
            </div>

            <div className="contact__secure">
              <ShieldCheck size={15} aria-hidden="true" />
              Your message is used only to reply to you. No tracking, no spam.
            </div>
          </div>

          <form className="contact__form card-surface" onSubmit={onSubmit} noValidate>
            <div className="contact__form-head">
              <div>
                <span className="mini-label">Send a message</span>
                <h3>Start a conversation</h3>
              </div>
              <span className="contact__form-mark">01 — 04</span>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  className={fieldClass('name')}
                  value={values.name}
                  onChange={(event) => update('name', event.target.value)}
                  placeholder="Ada Lovelace"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <span className="field__error" id="name-error">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={fieldClass('email')}
                  value={values.email}
                  onChange={(event) => update('email', event.target.value)}
                  placeholder="ada@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <span className="field__error" id="email-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="subject">What is this about?</label>
              <select
                id="subject"
                name="subject"
                className={fieldClass('subject')}
                value={values.subject}
                onChange={(event) => update('subject', event.target.value)}
                aria-invalid={Boolean(errors.subject)}
              >
                {subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
              </select>
              {errors.subject && <span className="field__error">{errors.subject}</span>}
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                className={fieldClass('message')}
                value={values.message}
                onChange={(event) => update('message', event.target.value)}
                placeholder="A little context about what you need..."
                rows={6}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              <div className="field__foot">
                {errors.message ? <span className="field__error" id="message-error">{errors.message}</span> : <span>Be specific — it helps me help you.</span>}
                <span>{values.message.length}/2000</span>
              </div>
            </div>

            <input
              type="text"
              name="website"
              value=""
              onChange={() => undefined}
              tabIndex={-1}
              autoComplete="off"
              className="sr-only"
              aria-hidden="true"
            />

            <Button type="submit" size="lg" disabled={submitting} icon={submitting ? <LoaderCircle className="spin" size={17} /> : <Send size={17} />} iconRight={!submitting ? <Check size={16} /> : undefined}>
              {submitting ? 'Sending...' : 'Send message'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
