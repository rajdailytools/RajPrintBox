import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Mail, Send } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../config/site';
import { usePageSEO } from '../hooks/usePageSEO';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedDemo, setValidatedDemo] = useState(false);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ];

  usePageSEO({
    title: 'Contact Us | RajPrintBox',
    description:
      'Get in touch with RajPrintBox regarding printing calculators, feature suggestions, bug reports, or general questions.',
    path: '/contact',
    schemas: [buildBreadcrumbSchema(breadcrumbs)],
  });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please enter a short subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setValidatedDemo(false);
      return;
    }
    setValidatedDemo(true);
  };

  const configuredEmail = SITE_CONFIG.contactEmail.trim();
  const mailtoHref = configuredEmail
    ? `mailto:${configuredEmail}?subject=${encodeURIComponent(subject || 'RajPrintBox Inquiry')}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )}`
    : '';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="text-3xl sm:text-4xl font-bold text-[#17191F] dark:text-white tracking-tight">
          Contact RajPrintBox
        </h1>
        <p className="mt-3 text-base sm:text-lg text-[#68717C] dark:text-slate-300 leading-relaxed max-w-2xl">
          Have feedback on a printing calculator, a suggestion for a new print utility, or spotted an issue? Use the form below to prepare your inquiry.
        </p>
      </div>

      {/* Honest Demo / Backend Configuration Notice */}
      <div className="rounded-2xl p-5 bg-[#F6FAFB] dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 flex items-start gap-3.5 text-sm text-[#68717C] dark:text-slate-300">
        <Info className="w-5 h-5 text-[#087E9B] dark:text-[#16B8C4] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1.5">
          <p className="font-semibold text-[#17191F] dark:text-white">
            Form Delivery Notice
          </p>
          {configuredEmail ? (
            <p className="leading-relaxed">
              This website runs as a static frontend without a server-side mail relay. After validating your message below, you can open your email app directly to send it to{' '}
              <a
                href={`mailto:${configuredEmail}`}
                className="font-medium text-[#087E9B] dark:text-[#16B8C4] hover:underline"
              >
                {configuredEmail}
              </a>
              .
            </p>
          ) : (
            <p className="leading-relaxed">
              This contact form is currently operating in <strong>frontend demo mode</strong> because no backend email service or contact address is configured yet. Submitting the form validates your fields locally and does <strong>not</strong> transmit an email. Site administrators can enable direct email contact by setting the <code className="font-mono text-xs bg-white dark:bg-[#0D1117] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">VITE_CONTACT_EMAIL</code> environment variable or connecting a form endpoint.
            </p>
          )}
        </div>
      </div>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#141A23] border border-slate-200/85 dark:border-slate-800 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setValidatedDemo(false);
              }}
              placeholder="Enter your name"
              aria-invalid={Boolean(errors.name)}
              className={`w-full h-11 px-3.5 rounded-xl border bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                errors.name
                  ? 'border-[#F05A7E]'
                  : 'border-slate-200 dark:border-slate-700 focus:border-[#087E9B] dark:focus:border-[#16B8C4]'
              }`}
            />
            {errors.name && (
              <p role="alert" className="text-xs font-medium text-[#D93860] dark:text-[#FF7A99]">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setValidatedDemo(false);
              }}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              className={`w-full h-11 px-3.5 rounded-xl border bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
                errors.email
                  ? 'border-[#F05A7E]'
                  : 'border-slate-200 dark:border-slate-700 focus:border-[#087E9B] dark:focus:border-[#16B8C4]'
              }`}
            />
            {errors.email && (
              <p role="alert" className="text-xs font-medium text-[#D93860] dark:text-[#FF7A99]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setValidatedDemo(false);
            }}
            placeholder="Tool suggestion, calculation question, or feedback"
            aria-invalid={Boolean(errors.subject)}
            className={`w-full h-11 px-3.5 rounded-xl border bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors ${
              errors.subject
                ? 'border-[#F05A7E]'
                : 'border-slate-200 dark:border-slate-700 focus:border-[#087E9B] dark:focus:border-[#16B8C4]'
            }`}
          />
          {errors.subject && (
            <p role="alert" className="text-xs font-medium text-[#D93860] dark:text-[#FF7A99]">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-message" className="block text-sm font-medium text-[#17191F] dark:text-slate-200">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setValidatedDemo(false);
            }}
            placeholder="Describe how we can help..."
            aria-invalid={Boolean(errors.message)}
            className={`w-full p-3.5 rounded-xl border bg-white dark:bg-[#0D1117] text-sm text-[#17191F] dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors resize-y ${
              errors.message
                ? 'border-[#F05A7E]'
                : 'border-slate-200 dark:border-slate-700 focus:border-[#087E9B] dark:focus:border-[#16B8C4]'
            }`}
          />
          {errors.message && (
            <p role="alert" className="text-xs font-medium text-[#D93860] dark:text-[#FF7A99]">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087E9B] hover:bg-[#06637A] dark:bg-[#16B8C4] dark:hover:bg-[#129FA9] text-white dark:text-[#0D1117] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Validate Message</span>
          </button>

          {Object.keys(errors).length > 0 && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D93860] dark:text-[#FF7A99]">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
              Please fix the highlighted fields above.
            </span>
          )}
        </div>

        {validatedDemo && (
          <div
            role="status"
            className="rounded-xl p-4 bg-[#F6FAFB] dark:bg-[#0D1117] border border-[#087E9B]/40 dark:border-[#16B8C4]/40 space-y-3"
          >
            <div className="flex items-start gap-2.5 text-sm text-[#17191F] dark:text-white">
              <CheckCircle2 className="w-5 h-5 text-[#087E9B] dark:text-[#16B8C4] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">Form fields validated — no message has been sent yet</p>
                <p className="mt-1 text-xs sm:text-sm text-[#68717C] dark:text-slate-400 leading-relaxed">
                  {configuredEmail
                    ? 'Your inquiry is ready. Click the button below to open your default email client and send it.'
                    : 'Because no live email backend is connected in this deployment, your message was validated locally in demo mode only and was not delivered to an inbox.'}
                </p>
              </div>
            </div>
            {configuredEmail && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#087E9B] dark:bg-[#16B8C4] text-white dark:text-[#0D1117] text-xs font-semibold hover:opacity-95 transition-opacity"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Open Email Client to Send</span>
              </a>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
