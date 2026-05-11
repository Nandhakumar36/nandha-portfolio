import { memo, useState, useCallback, useRef, type FormEvent, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper, { SectionTitle } from '@/components/SectionWrapper';
import { profile } from '@/data/profile';

interface FormState {
  name: string;
  email: string;
  message: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

/** Simple email regex for client-side validation */
const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const Contact = memo(() => {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const validate = useCallback((): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!isValidEmail(form.email)) next.email = 'Valid email required';
    if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [form]);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      if (!validate()) return;
      setStatus('submitting');
      // Simulate async submission (replace with real API or service like Formspree)
      await new Promise((r) => setTimeout(r, 1500));
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    },
    [validate],
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
      // Clear error on change
      if (errors[name as keyof FormState]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors],
  );

  const inputClass = (field: keyof FormState) => `
    w-full px-4 py-3 rounded-xl bg-elevated border text-primary-token text-sm
    placeholder:text-muted-token outline-none transition-all duration-200
    focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30
    ${errors[field] ? 'border-red-500/60' : 'border-subtle'}
  `;

  return (
    <SectionWrapper id="contact" className="bg-surface/30">
      <SectionTitle
        title="Get In Touch"
        subtitle="Open to senior engineering roles and interesting distributed systems challenges — let's connect"
      />

      <div className="max-w-3xl mx-auto grid md:grid-cols-5 gap-10">
        {/* Info panel */}
        <motion.div
          variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
          className="md:col-span-2 space-y-6"
        >
          <div>
            <h3 className="text-lg font-semibold text-primary-token mb-1">Let&apos;s Talk</h3>
            <p className="text-secondary-token text-sm leading-relaxed">
              I&apos;m currently open to senior engineering roles, consulting, and interesting distributed systems projects.
            </p>
          </div>

          <div className="space-y-4">
            {profile.socials.email && (
              <a
                href={`mailto:${profile.socials.email}`}
                className="flex items-center gap-3 text-secondary-token hover:text-primary-token transition-colors text-sm"
                id="contact-email-link"
              >
                <span className="h-8 w-8 rounded-lg bg-primary-500/15 border border-primary-500/30 flex items-center justify-center text-primary-400">
                  ✉️
                </span>
                {profile.socials.email}
              </a>
            )}
            {profile.socials.github && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-secondary-token hover:text-primary-token transition-colors text-sm"
                id="contact-github-link"
              >
                <span className="h-8 w-8 rounded-lg bg-primary-500/15 border border-primary-500/30 flex items-center justify-center">
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" className="text-primary-400" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </span>
                GitHub
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-secondary-token hover:text-primary-token transition-colors text-sm"
                id="contact-linkedin-link"
              >
                <span className="h-8 w-8 rounded-lg bg-primary-500/15 border border-primary-500/30 flex items-center justify-center text-primary-400 text-xs font-bold">
                  in
                </span>
                LinkedIn
              </a>
            )}
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-resume-download"
                className="flex items-center gap-3 text-secondary-token hover:text-primary-token transition-colors text-sm"
              >
                <span className="h-8 w-8 rounded-lg bg-accent-500/15 border border-accent-500/30 flex items-center justify-center text-accent-400">
                  ↓
                </span>
                Download Resume
              </a>
            )}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
          className="md:col-span-3"
        >
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            className="glass-card p-6 md:p-8 space-y-5"
          >
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-accent-500/10 border border-accent-500/30 text-accent-400 text-sm"
                role="status"
              >
                ✅ Message sent! I&apos;ll get back to you soon.
              </motion.div>
            )}

            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-secondary-token mb-1.5">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputClass('name')}
                aria-describedby={errors.name ? 'name-error' : undefined}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p id="name-error" role="alert" className="mt-1 text-xs text-red-400">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-secondary-token mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass('email')}
                aria-describedby={errors.email ? 'email-error' : undefined}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p id="email-error" role="alert" className="mt-1 text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-secondary-token mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className={`${inputClass('message')} resize-none`}
                aria-describedby={errors.message ? 'message-error' : undefined}
                aria-invalid={!!errors.message}
              />
              {errors.message && (
                <p id="message-error" role="alert" className="mt-1 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            <motion.button
              id="contact-submit"
              type="submit"
              disabled={status === 'submitting'}
              whileHover={{ scale: status === 'submitting' ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="
                w-full py-3 rounded-xl font-semibold text-sm text-white
                bg-primary-500 hover:bg-primary-400
                disabled:opacity-60 disabled:cursor-not-allowed
                transition-colors duration-200
                flex items-center justify-center gap-2
              "
              aria-busy={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                    className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Sending…
                </>
              ) : (
                'Send Message →'
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
});

Contact.displayName = 'Contact';
export default Contact;
