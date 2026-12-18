import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Edit3,
  FileText,
  Link2,
  Upload,
  X,
} from 'lucide-react';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Button, FormField, ProgressBar, StatusBadge } from '@/components/ui/Primitives';
import { INTERNSHIP_PROGRAMS } from '@/data/mockData';
import { useAppState } from '@/state/AppStateContext';
import type { DomainTag, ExperienceLevel, TrackApplicationData } from '@/types/skillinf';
import {
  extractUrlHost,
  RESUME_ALLOWED_EXTENSIONS,
  validateHttpUrl,
  validateLocalFile,
} from '@/utils/formValidation';

interface TrackFormConfig {
  subtitle: string;
  requireResume: boolean;
  showResume: boolean;
  primaryLinkKey: 'github' | 'portfolio';
  primaryLinkLabel: string;
  primaryLinkPlaceholder: string;
  secondaryLinkLabel: string;
  secondaryLinkPlaceholder: string;
  optionalThirdLabel: string;
  optionalThirdPlaceholder: string;
}

const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  'Beginner friendly',
  'Intermediate',
  'Project track',
];

function getTrackFormConfig(domain: DomainTag): TrackFormConfig {
  if (domain === 'AI & ML') {
    return {
      subtitle: 'Resume, level & GitHub profile',
      requireResume: true,
      showResume: true,
      primaryLinkKey: 'github',
      primaryLinkLabel: 'GitHub profile or repository URL *',
      primaryLinkPlaceholder: 'https://github.com/username',
      secondaryLinkLabel: 'Notebook or dataset link (optional)',
      secondaryLinkPlaceholder: 'https://colab.research.google.com/...',
      optionalThirdLabel: 'Portfolio or Kaggle URL (optional)',
      optionalThirdPlaceholder: 'https://kaggle.com/...',
    };
  }
  if (domain === 'UI/UX Design') {
    return {
      subtitle: 'Portfolio showcase & design background',
      requireResume: false,
      showResume: true,
      primaryLinkKey: 'portfolio',
      primaryLinkLabel: 'Portfolio or Figma showcase URL *',
      primaryLinkPlaceholder: 'https://figma.com/@username',
      secondaryLinkLabel: 'Case study link (optional)',
      secondaryLinkPlaceholder: 'https://notion.so/case-study',
      optionalThirdLabel: 'GitHub URL (optional)',
      optionalThirdPlaceholder: 'https://github.com/username',
    };
  }
  if (domain === 'Web Development' || domain === 'Python' || domain === 'Cybersecurity' || domain === 'Cloud Computing') {
    return {
      subtitle: 'Code repository & technical level',
      requireResume: false,
      showResume: true,
      primaryLinkKey: 'github',
      primaryLinkLabel: 'GitHub repository or profile URL *',
      primaryLinkPlaceholder: 'https://github.com/username',
      secondaryLinkLabel: 'Deployed demo or site URL (optional)',
      secondaryLinkPlaceholder: 'https://your-project.vercel.app',
      optionalThirdLabel: 'Portfolio URL (optional)',
      optionalThirdPlaceholder: 'https://portfolio.example.com',
    };
  }
  return {
    subtitle: 'Work sample & analytical background',
    requireResume: false,
    showResume: true,
    primaryLinkKey: 'portfolio',
    primaryLinkLabel: 'Portfolio, notebook, or GitHub URL *',
    primaryLinkPlaceholder: 'https://github.com/username/project',
    secondaryLinkLabel: 'Dashboard or report link (optional)',
    secondaryLinkPlaceholder: 'https://...',
    optionalThirdLabel: 'LinkedIn or site URL (optional)',
    optionalThirdPlaceholder: 'https://...',
  };
}

type ResumeUploadState = 'empty' | 'uploading' | 'uploaded' | 'error';

export const TrackApplicationScreen: React.FC<{ programId?: string }> = ({ programId }) => {
  const {
    goBack,
    student,
    submittedApplications,
    submitTrackApplication,
    reducedMotion,
  } = useAppState();

  const program =
    INTERNSHIP_PROGRAMS.find((p) => p.id === programId) ?? INTERNSHIP_PROGRAMS[1];
  const config = getTrackFormConfig(program.domain);
  const existing = submittedApplications[program.id];

  const defaultPrimaryUrl =
    existing
      ? config.primaryLinkKey === 'github'
        ? existing.githubUrl ?? ''
        : existing.portfolioUrl ?? ''
      : config.primaryLinkKey === 'github'
        ? student.portfolioLinks.find((l) => l.url.includes('github'))?.url ?? ''
        : student.portfolioLinks.find((l) => !l.url.includes('github'))?.url ?? '';

  const [step, setStep] = useState<'edit' | 'review'>('edit');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    existing?.experienceLevel ?? program.level,
  );
  const [primaryUrl, setPrimaryUrl] = useState(defaultPrimaryUrl);
  const [secondaryUrl, setSecondaryUrl] = useState(existing?.notebookOrCaseStudyUrl ?? '');
  const [thirdUrl, setThirdUrl] = useState(
    existing
      ? config.primaryLinkKey === 'github'
        ? existing.portfolioUrl ?? ''
        : existing.githubUrl ?? ''
      : '',
  );
  const [note, setNote] = useState(existing?.note ?? '');

  const [resumeName, setResumeName] = useState(existing?.resumeName ?? '');
  const [resumeSizeLabel, setResumeSizeLabel] = useState(existing?.resumeSizeLabel ?? '');
  const [resumeState, setResumeState] = useState<ResumeUploadState>(
    existing?.resumeName ? 'uploaded' : 'empty',
  );
  const [resumeProgress, setResumeProgress] = useState(existing?.resumeName ? 100 : 0);
  const [resumeError, setResumeError] = useState('');

  const [touched, setTouched] = useState({
    primary: false,
    secondary: false,
    third: false,
    resume: false,
  });

  const primaryRef = useRef<HTMLInputElement | null>(null);
  const secondaryRef = useRef<HTMLInputElement | null>(null);
  const thirdRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTimersRef = useRef<number[]>([]);

  const clearTimers = () => {
    uploadTimersRef.current.forEach((id) => window.clearTimeout(id));
    uploadTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const primaryErr = touched.primary
    ? validateHttpUrl(primaryUrl, {
        required: true,
        label: config.primaryLinkKey === 'github' ? 'GitHub URL' : 'portfolio URL',
      })
    : undefined;
  const secondaryErr = touched.secondary
    ? validateHttpUrl(secondaryUrl, { required: false, label: 'supporting link' })
    : undefined;
  const thirdErr = touched.third
    ? validateHttpUrl(thirdUrl, { required: false, label: 'optional URL' })
    : undefined;
  const missingRequiredResume =
    config.requireResume && touched.resume && resumeState !== 'uploaded';

  const startUpload = (name: string, sizeLabel: string) => {
    clearTimers();
    setResumeError('');
    setResumeName(name);
    setResumeSizeLabel(sizeLabel);
    setResumeState('uploading');
    setResumeProgress(28);
    const t1 = window.setTimeout(() => setResumeProgress(76), 130);
    const t2 = window.setTimeout(() => {
      setResumeProgress(100);
      setResumeState('uploaded');
    }, 300);
    uploadTimersRef.current = [t1, t2];
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const result = validateLocalFile(file, RESUME_ALLOWED_EXTENSIONS);
    if (!result.ok) {
      clearTimers();
      setResumeName('');
      setResumeSizeLabel('');
      setResumeProgress(0);
      setResumeError(result.error);
      setResumeState('error');
      return;
    }
    startUpload(file.name, result.sizeLabel);
  };

  const handleRemoveResume = () => {
    clearTimers();
    setResumeName('');
    setResumeSizeLabel('');
    setResumeProgress(0);
    setResumeError('');
    setResumeState('empty');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleReviewContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const pErr = validateHttpUrl(primaryUrl, {
      required: true,
      label: config.primaryLinkKey === 'github' ? 'GitHub URL' : 'portfolio URL',
    });
    const sErr = validateHttpUrl(secondaryUrl, {
      required: false,
      label: 'supporting link',
    });
    const tErr = validateHttpUrl(thirdUrl, {
      required: false,
      label: 'optional URL',
    });
    setTouched({ primary: true, secondary: true, third: true, resume: true });

    if (config.requireResume && resumeState !== 'uploaded') {
      setResumeError('Attach a resume (PDF or DOCX) or use the sample resume option.');
      setResumeState('error');
      return;
    }
    if (pErr) {
      primaryRef.current?.focus();
      return;
    }
    if (sErr) {
      secondaryRef.current?.focus();
      return;
    }
    if (tErr) {
      thirdRef.current?.focus();
      return;
    }
    if (resumeState === 'uploading') return;

    setStep('review');
  };

  const buildPayload = (): TrackApplicationData => ({
    programId: program.id,
    programTitle: program.title,
    domain: program.domain,
    experienceLevel,
    resumeName: resumeState === 'uploaded' ? resumeName : undefined,
    resumeSizeLabel: resumeState === 'uploaded' ? resumeSizeLabel : undefined,
    githubUrl:
      config.primaryLinkKey === 'github'
        ? primaryUrl.trim()
        : thirdUrl.trim() || undefined,
    portfolioUrl:
      config.primaryLinkKey === 'portfolio'
        ? primaryUrl.trim()
        : thirdUrl.trim() || undefined,
    notebookOrCaseStudyUrl: secondaryUrl.trim() || undefined,
    note: note.trim() || undefined,
    submittedAt: 'Submitted in local prototype',
  });

  const handleConfirmSubmit = () => {
    submitTrackApplication(buildPayload());
  };

  const inputBaseClass =
    'min-h-[48px] w-full min-w-0 rounded-[14px] border bg-[#F8F7F0] px-3.5 text-[16px] text-[#18251E] overflow-hidden text-ellipsis focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B]';

  const primaryHost = extractUrlHost(primaryUrl);

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={() => (step === 'review' ? setStep('edit') : goBack())}
        title={step === 'review' ? 'Review application' : 'Track application'}
        subtitle={`${program.domain} · ${program.durationWeeks} weeks`}
      />

      <main className="device-screen__content flex-1 min-h-0 overflow-x-hidden px-4 pt-3 pb-4">
        {/* Track Identity Header Card */}
        <div className="si-mint-panel flex items-center justify-between gap-2.5 rounded-[18px] px-3.5 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-semibold text-[#2F6545]">{program.domain}</p>
            <p className="truncate text-[14px] font-semibold text-[#0B2B1E]">{program.title}</p>
          </div>
          <StatusBadge tone="demo">Step {step === 'edit' ? '1' : '2'} of 2</StatusBadge>
        </div>

        {step === 'edit' ? (
          <form
            id="track-apply-form"
            data-guide-target="application-form"
            onSubmit={handleReviewContinue}
            noValidate
            className="mt-3.5 flex flex-col gap-3.5 pb-2"
          >
            {/* Conditional Track Notice */}
            <p className="text-[13px] leading-[1.45] text-[#435247]">
              Fields match {program.domain} track requirements (
              {config.subtitle.replace(/^(Resume|Portfolio|Code|Work)/, (w) => w.toLowerCase())}).
            </p>

            {/* 1. Resume Upload (Conditional — Required on AI & ML, optional elsewhere) */}
            {config.showResume && (
              <section
                aria-label="Resume upload"
                className={`rounded-[18px] border p-3.5 transition-colors ${
                  resumeState === 'error' || missingRequiredResume
                    ? 'border-[#7F2F23]/40 bg-[#F4E4DF]/65'
                    : 'border-[#143A2B]/14 bg-[#F8F7F0]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  id="apply-resume-upload"
                  type="file"
                  accept={RESUME_ALLOWED_EXTENSIONS.join(',')}
                  className="hidden"
                  aria-hidden="true"
                  tabIndex={-1}
                  onChange={handleResumeChange}
                />

                {resumeState === 'empty' && (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[13.5px] font-semibold text-[#0B2B1E]">
                          Resume {config.requireResume ? '*' : '(optional)'}
                        </p>
                        <p className="text-[12px] text-[#536258]">
                          PDF or DOCX · Max 10 MB
                        </p>
                      </div>
                      {config.requireResume && <StatusBadge tone="warning">Required</StatusBadge>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#143A2B]/18 bg-[#E3EBDD]/70 px-3.5 text-[12.5px] font-semibold text-[#143A2B] hover:bg-[#E3EBDD]"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Upload resume</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => startUpload('Arjun-Sharma-Resume.pdf', '340 KB')}
                        className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-2.5 text-[12px] font-semibold text-[#1D5C3F] hover:underline"
                      >
                        Use sample resume
                      </button>
                    </div>
                  </div>
                )}

                {resumeState === 'uploading' && (
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold text-[#0B2B1E]">
                          Preparing resume (Local)…
                        </p>
                        <p className="truncate text-[12px] text-[#536258]">{resumeName}</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveResume}
                        className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full px-3 text-[12px] font-semibold text-[#143A2B]"
                      >
                        Cancel
                      </button>
                    </div>
                    <ProgressBar
                      value={resumeProgress}
                      label="Resume upload progress"
                      className="mt-2"
                      reducedMotion={reducedMotion}
                    />
                  </div>
                )}

                {resumeState === 'uploaded' && (
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#0B2B1E] text-[#C9EC50]">
                        <FileText className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-semibold text-[#0B2B1E]">
                          {resumeName}
                        </p>
                        <p className="text-[12px] text-[#536258]">
                          {resumeSizeLabel} · Attached
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveResume}
                      aria-label="Remove resume"
                      className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#143A2B]/14 bg-[#E3EBDD]/55 text-[#143A2B]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {resumeState === 'error' && (
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 flex-1 items-start gap-2 text-[#7F2F23]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="text-[13px] font-semibold">Resume needed</p>
                        <p className="mt-0.5 text-[12px] leading-[1.35]">
                          {resumeError || 'Attach a PDF or DOCX resume to continue.'}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#7F2F23]/25 bg-[#F8F7F0] px-3 text-[12px] font-semibold text-[#7F2F23]"
                      >
                        Choose file
                      </button>
                      <button
                        type="button"
                        onClick={() => startUpload('Arjun-Sharma-Resume.pdf', '340 KB')}
                        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-2 text-[12px] font-semibold text-[#1D5C3F]"
                      >
                        Use sample
                      </button>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* 2. Experience Level */}
            <div>
              <p className="text-[13.5px] font-semibold text-[#143A2B]">
                Experience level *
              </p>
              <div
                className="mt-1.5 grid grid-cols-3 gap-2"
                role="radiogroup"
                aria-label="Experience level"
              >
                {EXPERIENCE_LEVELS.map((lvl) => {
                  const selected = experienceLevel === lvl;
                  const shortLabel =
                    lvl === 'Beginner friendly'
                      ? 'Beginner'
                      : lvl === 'Intermediate'
                        ? 'Intermediate'
                        : 'Project track';
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setExperienceLevel(lvl)}
                      className={`min-h-[44px] rounded-[12px] border px-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#0B2B1E] bg-[#0B2B1E] text-[#C9EC50]'
                          : 'border-[#143A2B]/14 bg-[#F8F7F0] text-[#18251E] hover:bg-[#E3EBDD]/60'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Primary Track Link (Conditional GitHub / Portfolio) */}
            <FormField
              id="apply-primary-url"
              label={config.primaryLinkLabel}
              error={primaryErr}
              hint={
                !primaryErr && primaryHost
                  ? `Valid link · ${primaryHost}`
                  : 'Required · Full URL starting with https:// or http://'
              }
            >
              <input
                ref={primaryRef}
                id="apply-primary-url"
                type="url"
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required
                aria-invalid={Boolean(primaryErr)}
                aria-describedby={primaryErr ? 'apply-primary-url-error' : 'apply-primary-url-hint'}
                value={primaryUrl}
                onChange={(e) => setPrimaryUrl(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, primary: true }))}
                placeholder={config.primaryLinkPlaceholder}
                className={`${inputBaseClass} ${
                  primaryErr ? 'border-[#7F2F23]/65' : 'border-[#143A2B]/18'
                }`}
              />
            </FormField>

            {/* 4. Secondary Track-Specific Link */}
            <FormField
              id="apply-secondary-url"
              label={config.secondaryLinkLabel}
              error={secondaryErr}
            >
              <input
                ref={secondaryRef}
                id="apply-secondary-url"
                type="url"
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                aria-invalid={Boolean(secondaryErr)}
                aria-describedby={secondaryErr ? 'apply-secondary-url-error' : undefined}
                value={secondaryUrl}
                onChange={(e) => setSecondaryUrl(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, secondary: true }))}
                placeholder={config.secondaryLinkPlaceholder}
                className={`${inputBaseClass} ${
                  secondaryErr ? 'border-[#7F2F23]/65' : 'border-[#143A2B]/18'
                }`}
              />
            </FormField>

            {/* 5. Optional Cross-Link */}
            <FormField
              id="apply-third-url"
              label={config.optionalThirdLabel}
              error={thirdErr}
            >
              <input
                ref={thirdRef}
                id="apply-third-url"
                type="url"
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                aria-invalid={Boolean(thirdErr)}
                aria-describedby={thirdErr ? 'apply-third-url-error' : undefined}
                value={thirdUrl}
                onChange={(e) => setThirdUrl(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, third: true }))}
                placeholder={config.optionalThirdPlaceholder}
                className={`${inputBaseClass} ${
                  thirdErr ? 'border-[#7F2F23]/65' : 'border-[#143A2B]/18'
                }`}
              />
            </FormField>

            {/* 6. Motivation Note (Optional) */}
            <FormField
              id="apply-note"
              label="Why this track interests you (optional)"
              hint="Saved only inside this local prototype session."
            >
              <textarea
                id="apply-note"
                rows={2}
                maxLength={240}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share a brief learning goal or project idea..."
                className="min-h-[76px] w-full resize-none rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] p-3 text-[16px] leading-[1.45] text-[#18251E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#143A2B]"
              />
            </FormField>
          </form>
        ) : (
          <section
            data-guide-target="application-form"
            aria-label="Review application details"
            className="mt-3.5 flex flex-col gap-3"
          >
            <div className="si-ivory-card rounded-[22px] p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="si-h3 text-[#0B2B1E]">Check your details</h2>
                <button
                  type="button"
                  onClick={() => setStep('edit')}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 text-[12.5px] font-semibold text-[#1D5C3F] hover:bg-[#E3EBDD]/60 cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
              </div>

              <dl className="mt-3 divide-y divide-[#0B2B1E]/8 text-[13.5px]">
                <div className="py-2.5">
                  <dt className="text-[12px] text-[#536258]">Experience level</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B2B1E]">{experienceLevel}</dd>
                </div>

                {resumeState === 'uploaded' && resumeName && (
                  <div className="py-2.5">
                    <dt className="text-[12px] text-[#536258]">Resume</dt>
                    <dd className="mt-0.5 flex items-center gap-1.5 font-medium text-[#0B2B1E]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2F6545]" aria-hidden="true" />
                      <span className="min-w-0 truncate">
                        {resumeName} ({resumeSizeLabel})
                      </span>
                    </dd>
                  </div>
                )}

                <div className="py-2.5">
                  <dt className="text-[12px] text-[#536258]">
                    {config.primaryLinkKey === 'github' ? 'GitHub URL' : 'Portfolio URL'}
                  </dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 break-all font-medium text-[#0B2B1E]">
                    <Link2 className="h-3.5 w-3.5 shrink-0 text-[#2F6545]" aria-hidden="true" />
                    <span>{primaryUrl.trim()}</span>
                  </dd>
                </div>

                {secondaryUrl.trim() && (
                  <div className="py-2.5">
                    <dt className="text-[12px] text-[#536258]">{config.secondaryLinkLabel}</dt>
                    <dd className="mt-0.5 break-all text-[#18251E]">{secondaryUrl.trim()}</dd>
                  </div>
                )}

                {thirdUrl.trim() && (
                  <div className="py-2.5">
                    <dt className="text-[12px] text-[#536258]">{config.optionalThirdLabel}</dt>
                    <dd className="mt-0.5 break-all text-[#18251E]">{thirdUrl.trim()}</dd>
                  </div>
                )}

                {note.trim() && (
                  <div className="py-2.5">
                    <dt className="text-[12px] text-[#536258]">Note</dt>
                    <dd className="mt-0.5 leading-[1.45] text-[#435247]">{note.trim()}</dd>
                  </div>
                )}
              </dl>
            </div>

            <p className="rounded-[14px] bg-[#E3EBDD]/70 px-3.5 py-2.5 text-[12px] leading-[1.45] text-[#435247]">
              Local demo confirmation only — no real backend submission or email review queue is triggered.
            </p>
          </section>
        )}
      </main>

      <div data-guide-target="application-submit" className="shrink-0 border-t border-[#0B2B1E]/10 bg-[#F3F1E7]/96 px-4 pt-2.5 pb-[calc(82px+env(safe-area-inset-bottom,0px))]">
        {step === 'edit' ? (
          <Button
            type="submit"
            form="track-apply-form"
            variant="primary"
            fullWidth
            disabled={resumeState === 'uploading'}
          >
            <span>Review application</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button variant="primary" fullWidth onClick={handleConfirmSubmit}>
            <span>Submit application</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
};
