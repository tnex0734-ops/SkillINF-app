import React, { useMemo, useState } from 'react';
import { ChevronDown, Mail, MessageSquareHeart, Send } from 'lucide-react';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  Button,
  FilterChip,
  FormField,
  StatusBadge,
} from '@/components/ui/Primitives';
import { SUPPORT_FAQS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';
import type { SupportFaq } from '@/types/skillinf';

/* ----------------------------- 28. Support ------------------------------ */
export const SupportScreen: React.FC = () => {
  const { goBack, student, showToast, reducedMotion } = useAppState();
  const [faqCategory, setFaqCategory] = useState<'All' | SupportFaq['category']>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(SUPPORT_FAQS[0].id);

  const [topic, setTopic] = useState('Internship or module question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(false);

  const faqs = useMemo(
    () =>
      faqCategory === 'All'
        ? SUPPORT_FAQS
        : SUPPORT_FAQS.filter((f) => f.category === faqCategory),
    [faqCategory],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 12) {
      setError('Please describe your question in at least 12 characters.');
      return;
    }
    setError('');
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSubmittedTicket(true);
      showToast('Support note logged in demo session', 'success');
    }, 150);
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Help & Support"
        subtitle="FAQs & demo contact"
      />

      <main className="device-screen__content px-4 pt-3">
        <div className="si-mint-panel flex items-center justify-between gap-3 rounded-[22px] p-4">
          <div className="min-w-0">
            <StatusBadge tone="demo">Prototype channel</StatusBadge>
            <h2 className="si-editorial-h1 mt-2 text-[#0B2B1E]">
              Need a hand with Skillinf?
            </h2>
            <p className="mt-0.5 text-[13px] text-[#43564A]">
              Browse common answers below or send a mock support note.
            </p>
          </div>
          <InfiCharacter
            pose="encourage"
            size="sm"
            reducedMotion={reducedMotion}
            decorative
          />
        </div>

        {/* FAQ Filters */}
        <div data-guide-target="support-search" className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 py-1">
          {(
            ['All', 'Internships', 'Projects & Reviews', 'Certificates', 'Connect & Safety'] as const
          ).map((cat) => (
            <FilterChip
              key={cat}
              selected={faqCategory === cat}
              onClick={() => setFaqCategory(cat)}
            >
              {cat}
            </FilterChip>
          ))}
        </div>

        {/* FAQ Accordion */}
        <section data-guide-target="support-faq" className="mt-3 flex flex-col gap-2" aria-label="Frequently asked questions">
          {faqs.map((faq) => {
            const expanded = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="si-ivory-card overflow-hidden rounded-[18px]"
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaqId(expanded ? null : faq.id)}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
                >
                  <span className="text-[14px] font-bold text-[#143A2B]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#43564A] transition-transform ${
                      expanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <div className="border-t border-[#143A2B]/8 px-4 py-3 text-[13.5px] leading-relaxed text-[#43564A]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Direct support form */}
        <section data-guide-target="support-contact" className="si-ivory-card mt-5 rounded-[22px] p-4 pb-5" aria-label="Contact support form">
          <div className="flex items-center justify-between gap-2">
            <h2 className="si-h4 text-[#143A2B]">
              Send an issue or note
            </h2>
            <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#43564A]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Demo form
            </span>
          </div>

          {submittedTicket ? (
            <div className="mt-3 rounded-[18px] bg-[#E3EBDD] p-4 text-center">
              <MessageSquareHeart
                className="mx-auto h-7 w-7 text-[#143A2B]"
                aria-hidden="true"
              />
              <p className="font-display mt-2 text-[15.5px] font-bold text-[#143A2B]">
                Note recorded locally (Demo)
              </p>
              <p className="mt-1 text-[13px] text-[#43564A]">
                Topic: {topic}. No live ticket was sent over the network.
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-3"
                onClick={() => {
                  setSubmittedTicket(false);
                  setMessage('');
                }}
              >
                Send another note
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-3 flex flex-col gap-3">
              <FormField id="sup-topic" label="Category">
                <select
                  id="sup-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F3F1E7] px-3 text-[16px] text-[#18251E]"
                >
                  <option>Internship or module question</option>
                  <option>Project review / resubmission</option>
                  <option>Connect safety report</option>
                  <option>Certificate preview issue</option>
                </select>
              </FormField>

              <FormField
                id="sup-email"
                label="Reply email (sample)"
                hint="Pre-filled from your demo session."
              >
                <input
                  id="sup-email"
                  type="email"
                  readOnly
                  value={student.email}
                  className="min-h-[46px] w-full rounded-[14px] border border-[#143A2B]/12 bg-[#E3EBDD]/60 px-3 text-[16px] text-[#43564A]"
                />
              </FormField>

              <FormField id="sup-msg" label="How can we help?" error={error}>
                <textarea
                  id="sup-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the issue or question..."
                  className="w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F3F1E7] p-3 text-[16px] text-[#18251E]"
                />
              </FormField>

              <Button type="submit" variant="primary" fullWidth loading={sending}>
                <Send className="h-4 w-4" aria-hidden="true" />
                Submit demo note
              </Button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
};
