import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Eye, EyeOff, Sparkles } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Button, FilterChip, FormField, StatusBadge } from '@/components/ui/Primitives';
import { BACKGROUND_TEXTURES } from '@/data/assets';
import { DOMAIN_OPTIONS } from '@/data/mockData';
import { siDuration, siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import type { DomainTag, ExperienceLevel } from '@/types/skillinf';

/* ----------------------------- 02. Welcome ------------------------------ */
export const WelcomeScreen: React.FC = () => {
  const { navigate, signInDemo, student, reducedMotion } = useAppState();

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <div className="device-screen__content device-screen__content--no-nav flex flex-col justify-between px-5 pt-4">
        <div>
          <div className="flex items-center justify-between">
            <BrandMark />
            <StatusBadge tone="demo">Prototype</StatusBadge>
          </div>

          <div className="si-hero-gloss relative mt-4 overflow-hidden rounded-[30px] p-5 text-[#F3F1E7]">
            <img
              src={BACKGROUND_TEXTURES.greenBrush}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 mix-blend-screen"
            />
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C9EC50]/18 px-3 py-1 text-[11.5px] font-semibold text-[#D8F36F]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Project-led internships
              </span>
              <InfiCharacter
                pose="wave"
                size="md"
                ambient="idle"
                reducedMotion={reducedMotion}
                alt="Infi waving hello"
              />
            </div>

            <h1 className="font-display relative z-10 mt-2 text-[26px] leading-[1.15] font-bold tracking-tight">
              Build skills through real projects.
            </h1>

            <p className="relative z-10 mt-3 text-[14.5px] leading-relaxed text-[#D7E3D2]">
              Explore structured internship tracks, ship hands-on builds, receive constructive
              feedback, and showcase your Skill Passport.
            </p>

            <div className="relative z-10 mt-4 grid grid-cols-3 gap-1.5 text-[11px] font-medium">
              {['1. Explore', '2. Apply', '3. Learn', '4. Build', '5. Review', '6. Certify'].map(
                (step) => (
                  <span
                    key={step}
                    className="rounded-full bg-[#F3F1E7]/12 px-2.5 py-1 text-center text-[#F3F1E7]"
                  >
                    {step}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 pb-2">
          <Button
            variant="primary"
            fullWidth
            onClick={() => navigate('create-account')}
          >
            Create account
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={() => navigate('sign-in')}
          >
            Sign in
          </Button>
          <button
            type="button"
            onClick={() => signInDemo(student.email)}
            className="mt-1 inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-[13.5px] font-semibold text-[#2F6545] hover:bg-[#E3EBDD] cursor-pointer"
          >
            Jump straight into demo as Arjun →
          </button>
        </div>
      </div>
    </div>
  );
};

/* ----------------------------- 03. Sign In ------------------------------ */
export const SignInScreen: React.FC = () => {
  const { goBack, navigate, signInDemo, student } = useAppState();
  const [identifier, setIdentifier] = useState(student.email);
  const [password, setPassword] = useState('SkillinfDemo#26');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { identifier?: string; password?: string } = {};
    if (!identifier.trim() || (!identifier.includes('@') && identifier.trim().length < 8)) {
      nextErrors.identifier = 'Enter a valid email address or 10-digit mobile number.';
    }
    if (password.trim().length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      signInDemo(identifier.trim());
    }
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader showBack onBack={goBack} title="Sign in" subtitle="Local prototype session" />
      <div className="device-screen__content device-screen__content--no-nav px-5 pt-5">
        <div className="si-mint-panel flex items-center justify-between gap-3 rounded-[20px] p-3.5">
          <div>
            <p className="text-[13px] font-semibold text-[#143A2B]">Demo preview mode</p>
            <p className="text-[12px] text-[#43564A]">
              No real account verification runs in this prototype.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setIdentifier(student.email);
              setPassword('SkillinfDemo#26');
              setErrors({});
            }}
            className="shrink-0 rounded-full bg-[#F8F7F0] border border-[#143A2B]/15 px-3 py-2 text-[12px] font-semibold text-[#143A2B] hover:bg-[#E3EBDD] cursor-pointer"
          >
            Fill demo
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
          <FormField
            id="signin-identifier"
            label="Email or mobile number"
            error={errors.identifier}
          >
            <input
              id="signin-identifier"
              type="email"
              inputMode="email"
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="email"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="student@college.edu"
              className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] px-3.5 text-[16px] text-[#18251E] placeholder:text-[#5E6D63]"
            />
          </FormField>

          <FormField id="signin-password" label="Password" error={errors.password}>
            <div className="relative">
              <input
                id="signin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] pr-12 pl-3.5 text-[16px] text-[#18251E]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-0 right-0 flex h-12 w-12 items-center justify-center rounded-r-[14px] text-[#43564A] hover:text-[#143A2B] cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Eye className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </FormField>

          <div className="pt-2">
            <Button type="submit" variant="primary" fullWidth>
              Continue to Skillinf
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </form>

        <div className="mt-6 border-t border-[#143A2B]/10 pt-4 text-center">
          <p className="text-[14px] text-[#43564A]">
            New to Skillinf?{' '}
            <button
              type="button"
              onClick={() => navigate('create-account')}
              className="font-semibold text-[#143A2B] underline underline-offset-4 cursor-pointer"
            >
              Create account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

/* ------------------------- 04. Create Account --------------------------- */
export const CreateAccountScreen: React.FC = () => {
  const { goBack, navigate, createAccountDemo } = useAppState();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!email.includes('@') || !email.includes('.')) {
      next.email = 'Enter a valid email address.';
    }
    if (password.length < 8) {
      next.password = 'Use at least 8 characters for your demo password.';
    }
    if (!consent) {
      next.consent = 'Please acknowledge that this prototype uses local sample data.';
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      createAccountDemo({ name, email, college });
    }
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Create account"
        subtitle="Step 1 of onboarding"
      />
      <div className="device-screen__content device-screen__content--no-nav px-5 pt-4">
        <form onSubmit={handleCreate} noValidate className="flex flex-col gap-3.5">
          <FormField id="reg-name" label="Full name" error={errors.name}>
            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Arjun Sharma"
              className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] px-3.5 text-[16px] text-[#18251E]"
            />
          </FormField>

          <FormField id="reg-email" label="Email address" error={errors.email}>
            <input
              id="reg-email"
              type="email"
              inputMode="email"
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@college.edu"
              className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] px-3.5 text-[16px] text-[#18251E]"
            />
          </FormField>

          <FormField
            id="reg-college"
            label="College / Institute (optional)"
            hint="Shown on your Skill Passport & Connect preview."
          >
            <input
              id="reg-college"
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="e.g. Sreenidhi Institute of Science & Technology"
              className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] px-3.5 text-[16px] text-[#18251E]"
            />
          </FormField>

          <FormField
            id="reg-password"
            label="Password"
            error={errors.password}
            hint={password.length >= 8 ? 'Length check passed (8+ chars).' : 'Minimum 8 characters.'}
          >
            <div className="relative">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="min-h-[48px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] pr-12 pl-3.5 text-[16px] text-[#18251E]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-0 right-0 flex h-12 w-12 items-center justify-center text-[#43564A] cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Eye className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </FormField>

          <div>
            <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[14px] bg-[#E3EBDD]/65 p-3 text-[13px] text-[#18251E]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#143A2B]"
              />
              <span>
                I understand this is an interactive frontend prototype storing session data
                locally only.
              </span>
            </label>
            {errors.consent && (
              <p role="alert" className="mt-1 text-[12.5px] font-medium text-[#7F2F23]">
                {errors.consent}
              </p>
            )}
          </div>

          <div className="pt-1">
            <Button type="submit" variant="primary" fullWidth>
              Continue to interests
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </form>

        <div className="mt-4 pb-2 text-center">
          <button
            type="button"
            onClick={() => navigate('sign-in')}
            className="min-h-[44px] px-3 text-[13.5px] font-semibold text-[#2F6545] cursor-pointer"
          >
            Already have an account? Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------- 05. Interest Setup -------------------------- */
export const InterestSetupScreen: React.FC = () => {
  const { student, saveInterests, reducedMotion } = useAppState();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDomains, setSelectedDomains] = useState<DomainTag[]>(student.interests);
  const [level, setLevel] = useState<ExperienceLevel>(student.experienceLevel);
  const [goal, setGoal] = useState(student.goal);

  const toggleDomain = (domain: DomainTag) => {
    setSelectedDomains((prev) =>
      prev.includes(domain) ? prev.filter((d) => d !== domain) : [...prev, domain],
    );
  };

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        title="Tailor your path"
        subtitle={`Step ${step} of 2`}
        rightSlot={
          <button
            type="button"
            onClick={() => saveInterests(selectedDomains, goal, level)}
            className="min-h-[44px] rounded-full px-3 text-[13px] font-semibold text-[#2F6545] hover:bg-[#E3EBDD] cursor-pointer"
          >
            Skip
          </button>
        }
      />
      <div className="device-screen__content device-screen__content--no-nav flex flex-col justify-between px-5 pt-4">
        <motion.div
          key={step}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : siDuration.route, ease: siEase.smoothOut }}
        >
          <div className="si-mint-panel flex items-center gap-3 rounded-[22px] p-3.5">
            <InfiCharacter
              pose={step === 1 ? 'thinking' : 'idea'}
              size="md"
              reducedMotion={reducedMotion}
              decorative
            />
            <p className="text-[13.5px] leading-snug text-[#18251E]">
              {step === 1
                ? 'Pick domains you want to explore. You can change these anytime.'
                : 'Tell Infi your starting pace and goal so Explore surfaces better tracks.'}
            </p>
          </div>

          {step === 1 ? (
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[18px] font-bold text-[#143A2B]">
                  Choose domains
                </h2>
                <span className="font-mono-num text-[12px] font-semibold text-[#43564A]">
                  {selectedDomains.length} selected
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {DOMAIN_OPTIONS.map((domain) => (
                  <FilterChip
                    key={domain}
                    selected={selectedDomains.includes(domain)}
                    onClick={() => toggleDomain(domain)}
                  >
                    {selectedDomains.includes(domain) && (
                      <Check className="h-3.5 w-3.5 text-[#C9EC50]" aria-hidden="true" />
                    )}
                    {domain}
                  </FilterChip>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 flex flex-col gap-5">
              <div>
                <h2 className="font-display text-[17px] font-bold text-[#143A2B]">
                  Current experience level
                </h2>
                <div className="mt-2.5 flex flex-col gap-2">
                  {(['Beginner friendly', 'Intermediate', 'Project track'] as ExperienceLevel[]).map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setLevel(opt)}
                        aria-pressed={level === opt}
                        className={`flex min-h-[48px] items-center justify-between rounded-[16px] border px-4 text-left text-[14.5px] font-semibold cursor-pointer ${
                          level === opt
                            ? 'border-[#143A2B] bg-[#143A2B] text-[#F3F1E7]'
                            : 'border-[#143A2B]/14 bg-[#F8F7F0] text-[#18251E]'
                        }`}
                      >
                        <span>{opt}</span>
                        {level === opt && (
                          <Check className="h-4 w-4 text-[#C9EC50]" aria-hidden="true" />
                        )}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <FormField id="goal-input" label="Primary learning goal (optional)">
                <textarea
                  id="goal-input"
                  rows={2}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F8F7F0] p-3 text-[16px] text-[#18251E]"
                />
              </FormField>
            </div>
          )}
        </motion.div>

        <div className="mt-6 flex items-center gap-2.5 pb-2">
          {step === 2 && (
            <Button variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
          )}
          {step === 1 ? (
            <Button variant="primary" fullWidth onClick={() => setStep(2)}>
              Next step
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              variant="primary"
              fullWidth
              onClick={() => saveInterests(selectedDomains, goal, level)}
            >
              Finish setup
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
