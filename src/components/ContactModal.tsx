import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Lightbulb, Mail, Send, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

type RequestCategory = 'Add a Device' | 'Feature Idea' | 'Bug / Fix' | 'General Feedback';

const CREATOR_EMAIL = 'idamgo469@gmail.com';

const REQUEST_CATEGORIES: RequestCategory[] = [
  'Add a Device',
  'Feature Idea',
  'Bug / Fix',
  'General Feedback',
];

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [category, setCategory] = useState<RequestCategory>('Add a Device');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const subjectLine = `[CalcStudio ${category}] Suggestion from ${name.trim() || 'Visitor'}`;
  const formattedBody = [
    `Request Type: ${category}`,
    `From: ${name.trim()}`,
    email.trim() ? `Reply Email: ${email.trim()}` : null,
    '',
    'Suggestion / Request Details:',
    message.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const mailtoHref = `mailto:${CREATOR_EMAIL}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(formattedBody)}`;
  const gmailWebHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CREATOR_EMAIL)}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CREATOR_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${CREATOR_EMAIL}\nSubject: ${subjectLine}\n\n${formattedBody}`);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and your suggestion or request.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setCategory('Add a Device');
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setCopiedDraft(false);
  };

  const handleResetAndClose = () => {
    handleReset();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={handleResetAndClose}
    >
      <div
        className="bg-white w-full max-w-md rounded-2xl border border-neutral-200 shadow-2xl p-5 sm:p-6 my-auto max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-neutral-100">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-600 mb-1">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Suggestions &amp; Requests</span>
            </div>
            <h2 id="contact-modal-title" className="font-display text-lg font-bold text-neutral-900">
              Suggest a Device or Feature
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
              Have a device, calculator feature, or improvement you&apos;d like to see added? Share your idea below.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close contact dialog"
            onClick={handleResetAndClose}
            className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Google Account Email Card */}
        <div className="mt-4 flex items-center justify-between gap-2 px-3.5 py-2.5 bg-neutral-50 border border-neutral-200/80 rounded-xl">
          <div className="flex items-center gap-2 min-w-0">
            <Mail className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <a
              href={`mailto:${CREATOR_EMAIL}`}
              className="text-xs font-mono text-neutral-800 hover:text-amber-600 transition-colors truncate"
            >
              {CREATOR_EMAIL}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="text-xs font-semibold text-neutral-900 hover:text-amber-600 inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-display text-base font-bold text-neutral-900">
              Suggestion Ready to Send
            </h3>
            <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
              Thank you, {name.trim()}! Send your <span className="font-medium text-neutral-900">{category}</span> request directly to{' '}
              <span className="font-mono text-neutral-900">{CREATOR_EMAIL}</span> using Gmail or your mail app.
            </p>

            <div className="mt-4 p-3 rounded-xl bg-neutral-50 border border-neutral-200/80 text-left">
              <p className="text-[11px] font-medium text-neutral-500 mb-1">
                {subjectLine}
              </p>
              <p className="text-xs text-neutral-800 whitespace-pre-wrap break-words max-h-28 overflow-y-auto">
                {message.trim()}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href={gmailWebHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-neutral-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Send via Gmail</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={mailtoHref}
                  className="py-2 px-3 rounded-full border border-neutral-300 text-neutral-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-neutral-50 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Mail App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="py-2 px-3 rounded-full border border-neutral-300 text-neutral-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  {copiedDraft ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedDraft ? 'Copied' : 'Copy Note'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-1 text-xs font-medium text-neutral-500 hover:text-neutral-900 cursor-pointer py-1"
              >
                Write another suggestion
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
            <div>
              <span className="block text-xs font-medium text-neutral-700 mb-1.5">
                What would you like to suggest?
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {REQUEST_CATEGORIES.map((item) => {
                  const active = category === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCategory(item)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-medium border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-neutral-900 text-white border-neutral-900'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-neutral-700 mb-1">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-neutral-700 mb-1">
                Your Email <span className="text-neutral-400 font-normal">(optional, for updates)</span>
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@gmail.com"
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-neutral-700 mb-1">
                Suggestion or Request
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Please add Xiaomi 15 Ultra or currency converter mode..."
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-600 font-medium">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-full bg-neutral-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Suggestion</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
