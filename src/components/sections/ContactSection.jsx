import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassPanel } from '../ui/GlassPanel';
import { SectionHeader } from '../ui/SectionHeader';
import { GlowButton } from '../ui/GlowButton';
import {
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedInIcon,
  LocationPinIcon,
  MailIcon,
} from '../../assets/icons';
import { PROFILE } from '../../data/portfolioData';

const SOCIAL_ICONS = {
  github: GithubIcon,
  linkedin: LinkedInIcon,
  email: MailIcon,
};

/**
 * Sector 05: Signal Relay — Interactive contact transmission console & social channels.
 */
export function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', scope: 'AI / ML Build', message: '' });
  const [status, setStatus] = useState('idle'); // idle | error | sent
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus('error');
      setErrorMsg('Please complete your name, email, and project brief before transmitting.');
      return;
    }
    setErrorMsg('');
    setStatus('sent');
  };

  return (
    <section
      id="contact"
      aria-label="Contact Kruthik BT"
      className="relative py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Relay Info */}
        <div className="lg:col-span-5 space-y-6" data-reveal>
          <SectionHeader
            sectorCode="06"
            sectorLabel="Signal Relay"
            title="Let's Build Something Extraordinary"
            description="Available for freelance engineering, AI/ML prototypes, full-stack web platforms, mobile apps, and automation systems."
          />

          <GlassPanel className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-slate-400">
                  Direct Frequency
                </p>
                <p className="mt-1 text-sm font-medium text-cyan-200 break-all">
                  {PROFILE.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs font-mono-tech text-cyan-200 hover:bg-cyan-400/20 transition-colors cursor-pointer"
              >
                {copied ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300 pt-2 border-t border-white/10">
              <LocationPinIcon className="w-4 h-4 text-cyan-400" />
              <span>
                {PROFILE.location} — IST (UTC+5:30)
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {PROFILE.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || MailIcon;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noreferrer noopener'}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </GlassPanel>
        </div>

        {/* Right Transmission Console */}
        <div className="lg:col-span-7" data-reveal>
          <GlassPanel className="p-6 sm:p-8">
            {status === 'sent' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-4"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-400/15 text-cyan-300">
                  <CheckIcon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-50">Signal Transmitted</h3>
                <p className="text-sm sm:text-base text-slate-300 max-w-md mx-auto">
                  Thanks, {formState.name}. Your brief ({formState.scope}) is queued — you can also reach me directly at{' '}
                  <a href={`mailto:${PROFILE.email}`} className="text-cyan-300 underline underline-offset-4">
                    {PROFILE.email}
                  </a>
                  .
                </p>
                <div className="pt-2">
                  <GlowButton
                    variant="secondary"
                    onClick={() => {
                      setFormState({ name: '', email: '', scope: 'AI / ML Build', message: '' });
                      setStatus('idle');
                    }}
                  >
                    Send Another Signal
                  </GlowButton>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono-tech uppercase tracking-wider text-slate-300 mb-2">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder="Ada Lovelace"
                      className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono-tech uppercase tracking-wider text-slate-300 mb-2">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-scope" className="block text-xs font-mono-tech uppercase tracking-wider text-slate-300 mb-2">
                    Mission Vector
                  </label>
                  <select
                    id="contact-scope"
                    value={formState.scope}
                    onChange={(e) => setFormState((s) => ({ ...s, scope: e.target.value }))}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="AI / ML Build">AI / Machine Learning Solution</option>
                    <option value="Web & 3D Experience">Web &amp; 3D Interactive Site</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Automation & Tooling">Automation &amp; Custom Tooling</option>
                    <option value="Collaboration / Opportunity">Collaboration / Internship</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono-tech uppercase tracking-wider text-slate-300 mb-2">
                    Transmission Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about the product, timeline, or problem you want to solve..."
                    className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none resize-y"
                  />
                </div>

                {status === 'error' && (
                  <p role="alert" className="text-xs text-rose-300 font-medium">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs font-mono-tech text-slate-400">
                    Encrypted HUD Relay // Ready
                  </span>
                  <GlowButton type="submit" variant="primary">
                    Transmit Signal
                  </GlowButton>
                </div>
              </form>
            )}
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
