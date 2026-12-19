import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored safely in restricted iframe environments
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject.trim() || `Message from ${form.name.trim() || 'Portfolio Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
  )}`;

  const contactCards = [
    {
      key: 'email',
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      copyable: true,
      external: false,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone}`,
      icon: Phone,
      copyable: true,
      external: false,
    },
    {
      key: 'location',
      label: 'Location',
      value: PROFILE.location,
      href: undefined,
      icon: MapPin,
      copyable: false,
      external: false,
    },
    {
      key: 'facebook',
      label: 'Social',
      value: 'Facebook Profile',
      href: PROFILE.facebookUrl,
      icon: Share2,
      copyable: false,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-[#FF2E93]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#FFD700] uppercase">
            Contact
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-[#F5F3F0] text-balance">
            Let&apos;s Connect &amp; Collaborate
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#B8B3AC]">
            Reach out for academic collaboration, teaching opportunities, community initiatives, or a friendly conversation.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Side: Glowing Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 grid gap-4"
          >
            {contactCards.map((card) => {
              const Icon = card.icon;
              const isCopied = copiedKey === card.key;
              return (
                <div
                  key={card.key}
                  className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-5 transition-all duration-200 hover:border-[#FF2E93]/45 hover:shadow-[0_12px_32px_-14px_rgba(255,46,147,0.3)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF2E93] to-[#E6A100] text-white shadow-[0_6px_20px_-6px_rgba(255,46,147,0.65)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#ABA59D]">
                        {card.label}
                      </p>
                      {card.href ? (
                        <a
                          href={card.href}
                          target={card.external ? '_blank' : undefined}
                          rel={card.external ? 'noopener noreferrer' : undefined}
                          className="mt-0.5 inline-flex max-w-full items-center gap-1.5 text-sm sm:text-[15px] font-semibold text-[#F5F3F0] transition-colors hover:text-[#FFD700] truncate"
                        >
                          <span className="truncate">{card.value}</span>
                          {card.external && (
                            <ExternalLink
                              className="h-3.5 w-3.5 shrink-0 text-[#FF6BB3]"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm sm:text-[15px] font-semibold text-[#F5F3F0] truncate">
                          {card.value}
                        </p>
                      )}
                    </div>
                  </div>

                  {card.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(card.key, card.value)}
                      aria-label={`Copy ${card.label}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#D6D1CB] cursor-pointer transition-colors hover:border-[#FFD700]/60 hover:text-[#FFD700]"
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-[#FFD700]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </motion.div>

          {/* Right Side: Glassmorphic Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="lg:col-span-7 glass-panel-glow rounded-3xl p-6 sm:p-8"
          >
            {submitted ? (
              <div className="flex flex-col items-start py-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF2E93] to-[#FFD700] text-[#121214]">
                  <Check className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#F5F3F0]">
                  Message Ready to Send
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#C5C0B9]">
                  Thank you, {form.name}. Your message has been prepared. Click below to open it directly in your email app and send it to {PROFILE.email}.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white btn-neon-gradient"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-[#F5F3F0] cursor-pointer transition-colors hover:border-[#FFD700] hover:text-[#FFD700]"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wide text-[#E3DDD5]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Full name"
                      className="mt-2 w-full rounded-xl border border-[#FF2E93]/30 bg-[#121216]/85 px-4 py-3 text-sm text-[#F5F3F0] placeholder:text-[#7E7871] transition-all focus:border-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FFD700]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-wide text-[#E3DDD5]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-[#FF2E93]/30 bg-[#121216]/85 px-4 py-3 text-sm text-[#F5F3F0] placeholder:text-[#7E7871] transition-all focus:border-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FFD700]/25"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold tracking-wide text-[#E3DDD5]"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Collaboration, teaching, or volunteering"
                    className="mt-2 w-full rounded-xl border border-[#FF2E93]/30 bg-[#121216]/85 px-4 py-3 text-sm text-[#F5F3F0] placeholder:text-[#7E7871] transition-all focus:border-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FFD700]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wide text-[#E3DDD5]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Write your message here..."
                    className="mt-2 w-full resize-y rounded-xl border border-[#FF2E93]/30 bg-[#121216]/85 px-4 py-3 text-sm text-[#F5F3F0] placeholder:text-[#7E7871] transition-all focus:border-[#FFD700] focus:outline-none focus:ring-2 focus:ring-[#FFD700]/25"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#FF2E93]/50 bg-[#FF2E93]/12 px-4 py-2.5 text-xs font-medium text-[#FFD0E6]"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white cursor-pointer btn-neon-gradient"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
