import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

const INQUIRY_TOPICS = ['Web Application', 'API & Backend', 'Mobile App', 'Consultation'];

export function ContactSection({ onNotify }: ContactSectionProps) {
  const reveal = useScrollReveal<HTMLDivElement>();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedDraft, setSubmittedDraft] = useState<{
    subject: string;
    body: string;
    mailto: string;
  } | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'draft', label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      onNotify(`${label} copied to clipboard`);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      onNotify(`Could not copy ${label.toLowerCase()} automatically`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and project note.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const subject = `[Portfolio Inquiry] ${topic} — ${trimmedName}`;
    const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nTopic: ${topic}\n\n${trimmedMessage}`;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmittedDraft({ subject, body, mailto });
    onNotify('Inquiry ready — open your email client or copy the message below');
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF]/65 dark:bg-[#131518]/60"
    >
      <div
        ref={reveal.ref}
        className={`mx-auto max-w-[1200px] px-6 md:px-10 py-20 md:py-28 reveal-item ${
          reveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left direct contact details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="font-[var(--font-mono)] text-xs text-[#57534E] dark:text-[#A3A09A] tabular-nums">
                04 · Contact
              </p>
              <h2 className="font-[var(--font-display)] text-balance text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#141413] dark:text-[#F2F1EC]">
                Let’s build something dependable together.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#57534E] dark:text-[#A3A09A]">
                Reach out with a question, project concept, or engineering role. I’m always open to thoughtful collaborations and technical conversations.
              </p>
            </div>

            <div className="divide-y divide-[#E2DFD7] dark:divide-[#242830] border-y border-[#E2DFD7] dark:border-[#242830]">
              {/* Email */}
              <div className="flex items-center justify-between gap-4 py-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <Mail
                    className="h-[18px] w-[18px] shrink-0 text-[#57534E] dark:text-[#A3A09A] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-[#57534E] dark:text-[#A3A09A]">Email</p>
                    <p className="text-sm font-medium text-[#141413] dark:text-[#F2F1EC] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email', 'Email address')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2DFD7] dark:border-[#242830] text-[#57534E] dark:text-[#A3A09A] hover:text-[#141413] dark:hover:text-[#F2F1EC] transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" strokeWidth={2} />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>

              {/* Call & WhatsApp */}
              <div className="flex items-center justify-between gap-4 py-5">
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <Phone
                    className="h-[18px] w-[18px] shrink-0 text-[#57534E] dark:text-[#A3A09A] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-[#57534E] dark:text-[#A3A09A]">
                      Call &amp; WhatsApp
                    </p>
                    <p className="font-[var(--font-mono)] text-sm font-medium text-[#141413] dark:text-[#F2F1EC] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors tabular-nums">
                      {PROFILE.phoneDisplay}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneDisplay, 'phone', 'Phone number')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2DFD7] dark:border-[#242830] text-[#57534E] dark:text-[#A3A09A] hover:text-[#141413] dark:hover:text-[#F2F1EC] transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" strokeWidth={2} />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5 py-5">
                <MapPin
                  className="h-[18px] w-[18px] shrink-0 text-[#57534E] dark:text-[#A3A09A]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-[#57534E] dark:text-[#A3A09A]">Location</p>
                  <p className="text-sm font-medium text-[#141413] dark:text-[#F2F1EC]">
                    {PROFILE.region}, {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right interactive inquiry composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E2DFD7] dark:border-[#242830] bg-[#F7F6F2] dark:bg-[#0B0C0E] p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-1">
                <h3 className="font-[var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#141413] dark:text-[#F2F1EC]">
                  Draft a Project Note
                </h3>
                <p className="text-sm text-[#57534E] dark:text-[#A3A09A]">
                  Prepare a structured message to open in your email app or copy directly.
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium text-[#57534E] dark:text-[#A3A09A]">
                  Topic
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {INQUIRY_TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#141413] dark:bg-[#F2F1EC] text-[#F7F6F2] dark:text-[#0B0C0E]'
                            : 'bg-[#FFFFFF] dark:bg-[#131518] border border-[#E2DFD7] dark:border-[#242830] text-[#57534E] dark:text-[#A3A09A] hover:text-[#141413] dark:hover:text-[#F2F1EC]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-[#57534E] dark:text-[#A3A09A]"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Kwame Mensah"
                    className="w-full rounded-lg border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#131518] px-3.5 py-2.5 text-sm text-[#141413] dark:text-[#F2F1EC] placeholder:text-[#A3A09A] dark:placeholder:text-[#57534E] focus:border-[#1D4ED8] dark:focus:border-[#60A5FA] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-[#57534E] dark:text-[#A3A09A]"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#131518] px-3.5 py-2.5 text-sm text-[#141413] dark:text-[#F2F1EC] placeholder:text-[#A3A09A] dark:placeholder:text-[#57534E] focus:border-[#1D4ED8] dark:focus:border-[#60A5FA] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-medium text-[#57534E] dark:text-[#A3A09A]"
                >
                  Project Summary
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief overview of what you are building, timeline, or how I can help."
                  className="w-full rounded-lg border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#131518] px-3.5 py-2.5 text-sm text-[#141413] dark:text-[#F2F1EC] placeholder:text-[#A3A09A] dark:placeholder:text-[#57534E] focus:border-[#1D4ED8] dark:focus:border-[#60A5FA] focus:outline-none transition-colors resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C] dark:text-[#F87171]">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-[#141413] dark:bg-[#F2F1EC] px-6 py-2.5 text-sm font-medium text-[#F7F6F2] dark:text-[#0B0C0E] hover:bg-[#1D4ED8] dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0C0E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
                >
                  Prepare Message
                </button>

                {submittedDraft && (
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedDraft(null);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="text-xs font-medium text-[#57534E] dark:text-[#A3A09A] hover:text-[#141413] dark:hover:text-[#F2F1EC] transition-colors cursor-pointer"
                  >
                    Clear form
                  </button>
                )}
              </div>

              {submittedDraft && (
                <div className="pt-5 border-t border-[#E2DFD7] dark:border-[#242830] space-y-4">
                  <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                    Draft prepared for {PROFILE.email}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedDraft.mailto}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] dark:bg-[#60A5FA] px-4 py-2 text-xs font-medium text-white dark:text-[#0B0C0E] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                    >
                      <span>Open in Email App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `${submittedDraft.subject}\n\n${submittedDraft.body}`,
                          'draft',
                          'Draft message',
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#131518] px-4 py-2 text-xs font-medium text-[#141413] dark:text-[#F2F1EC] hover:border-[#1D4ED8]/50 dark:hover:border-[#60A5FA]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'draft' ? (
                        <Check className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>Copy Message</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
