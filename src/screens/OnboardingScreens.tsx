import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { FeatureDeck } from '@/components/FeatureDeck';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ExperienceLevelCard } from '@/components/onboarding/ExperienceLevelCard';
import { SkillSelectionCard } from '@/components/onboarding/SkillSelectionCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SkillinfGrainient } from '@/components/backgrounds/SkillinfGrainient';
import { Button, FormField } from '@/components/ui/Primitives';
import { EXPERIENCE_LEVEL_OPTIONS } from '@/data/assets';
import { DOMAIN_OPTIONS } from '@/data/mockData';
import { siDuration, siEase } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import type { DomainTag, ExperienceLevel } from '@/types/skillinf';

/* ----------------------------- 02. Welcome ------------------------------ */
export const WelcomeScreen: React.FC = () => {
  const { navigate, signInDemo, student, reducedMotion } = useAppState();

  return (
    <div className="device-screen flex flex-col bg-gradient-to-b from-[#E8EFE2]/55 via-[#F5F2E8] to-[#F5F2E8]">
      <div className="device-screen__content device-screen__content--no-nav device-safe-top relative z-10 flex flex-col justify-between pt-3">
        <div>
          <header className="mt-2 flex items-center justify-center px-5">
            <BrandMark />
          </header>

          <div className="px-5 pt-2.5 text-center">
            <h1 className="si-display-xl text-[#0B2B1E]">
              Learn. Build. Grow.
            </h1>
            <p className="mx-auto mt-1.5 max-w-[300px] text-[13.5px] leading-snug text-[#435247]">
              Internships, guided learning tracks, and projects to help you build skills that show.
            </p>
          </div>

          <div data-guide-target="welcome-feature-deck">
            <FeatureDeck reducedMotion={reducedMotion} className="mt-2.5" />
          </div>
        </div>

        <div data-guide-target="welcome-primary-action" className="mt-3 flex flex-col gap-2 px-5 pb-2">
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
            className="inline-flex min-h-[42px] items-center justify-center rounded-full px-4 text-[13.5px] font-semibold text-[#1D6844] hover:bg-[#E2EBDD] cursor-pointer"
          >
            Explore demo as Arjun →
          </button>
        </div>
      </div>
    </div>
  );
};

/* ----------------------------- 03. Sign In ------------------------------ */
export const SignInScreen: React.FC = () => {
  const { goBack, navigate, signInDemo, student, reducedMotion } = useAppState();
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
    <div className="device-screen si-dark-surface flex flex-col bg-[#071F16]">
      <SkillinfGrainient reducedMotion={reducedMotion} />
      <ScreenHeader
        showBack
        dark
        onBack={goBack}
        title="Sign in"
        className="relative z-10"
      />
      <div className="device-screen__content device-screen__content--no-nav relative z-10 px-5 pt-4">
        <div className="mb-4">
          <h2 className="si-display-l text-[#F5F2E8]">Welcome back.</h2>
          <p className="mt-1 text-[14px] text-[#C7D8C0]">
            Pick up your active internship modules and mentor review notes.
          </p>
        </div>

        <form data-guide-target="auth-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 rounded-[24px] border border-[#DDF69C]/25 bg-[#F9F7F0]/96 p-4 shadow-[0_24px_56px_rgba(3,18,12,0.45)]">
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
              className="min-h-[48px] w-full rounded-[14px] border border-[#0B2B1E]/18 bg-[#F5F2E8] px-3.5 text-[16px] text-[#1C241E] placeholder:text-[#536258]"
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
                className="min-h-[48px] w-full rounded-[14px] border border-[#0B2B1E]/18 bg-[#F5F2E8] pr-12 pl-3.5 text-[16px] text-[#1C241E]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-0 right-0 flex h-12 w-12 items-center justify-center rounded-r-[14px] text-[#435247] hover:text-[#0B2B1E] cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Eye className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </FormField>

          <div data-guide-target="auth-primary-action">
            <Button type="submit" variant="primary" fullWidth>
              Continue to Skillinf
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </form>

        <div className="mt-5 flex flex-col items-center gap-3 border-t border-[#DDF69C]/15 pt-4 text-center">
          <button
            type="button"
            onClick={() => {
              setIdentifier(student.email);
              setPassword('SkillinfDemo#26');
              setErrors({});
            }}
            className="inline-flex min-h-[38px] items-center rounded-full border border-[#DDF69C]/28 bg-[#0B2B1E]/85 px-4 text-[12.5px] font-medium text-[#DDF69C] hover:bg-[#123D2C] cursor-pointer"
          >
            Fill sample credentials (Demo)
          </button>
          <p className="text-[14px] text-[#C7D8C0]">
            New to Skillinf?{' '}
            <button
              type="button"
              onClick={() => navigate('create-account')}
              className="font-semibold text-[#DDF69C] underline underline-offset-4 cursor-pointer"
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
  const { goBack, navigate, createAccountDemo, reducedMotion } = useAppState();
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
    <div className="device-screen si-dark-surface flex flex-col bg-[#071F16]">
      <SkillinfGrainient reducedMotion={reducedMotion} />
      <ScreenHeader
        showBack
        dark
        onBack={goBack}
        title="Create account"
        subtitle="Step 1 of onboarding"
        className="relative z-10"
      />
      <div className="device-screen__content device-screen__content--no-nav relative z-10 px-5 pt-4">
        <div className="mb-3.5">
          <h2 className="si-display-l text-[#F5F2E8]">Start your track.</h2>
          <p className="mt-1 text-[13.5px] text-[#C7D8C0]">
            Set up your student Skill Passport for this local preview.
          </p>
        </div>

        <form data-guide-target="account-form" onSubmit={handleCreate} noValidate className="flex flex-col gap-3 rounded-[24px] border border-[#DDF69C]/25 bg-[#F9F7F0]/96 p-4 shadow-[0_24px_56px_rgba(3,18,12,0.45)]">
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
              placeholder="e.g. Sreenidhi Institute"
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

          <div data-guide-target="account-primary-action" className="pt-1">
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
            className="min-h-[44px] px-3 text-[13.5px] font-semibold text-[#DDF69C] hover:underline cursor-pointer"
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

  const toggleDomain = (domain: DomainTag) => {
    setSelectedDomains((prev) =>
      prev.includes(domain) ? prev.filter((d) => d !== domain) : [...prev, domain],
    );
  };

  return (
    <div className="device-screen flex flex-col bg-[#F5F2E8]">
      <ScreenHeader
        title="Tailor your path"
        subtitle={`Step ${step} of 2`}
        rightSlot={
          <button
            type="button"
            onClick={() => saveInterests(selectedDomains, '', level)}
            className="min-h-[44px] rounded-full px-3 text-[13px] font-semibold text-[#1D6844] hover:bg-[#E3EBDD] cursor-pointer"
          >
            Skip
          </button>
        }
      />

      <div className="device-screen__content flex-1 min-h-0 overflow-y-auto px-4 pt-3 pb-4">
        <motion.div
          key={step}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : siDuration.route, ease: siEase.smoothOut }}
        >
          <div className="flex items-center gap-3 rounded-[20px] border border-[#D8DED0] bg-[#E3EBDD] px-3.5 py-2.5">
            <InfiCharacter
              pose={step === 1 ? 'thinking' : 'idea'}
              size="sm"
              reducedMotion={reducedMotion}
              decorative
            />
            <p className="text-[13px] leading-[1.4] text-[#18241E]">
              {step === 1
                ? 'Pick the domains you want to explore. You can change these anytime.'
                : 'Tell Infi your starting pace so we can suggest better tracks.'}
            </p>
          </div>

          {step === 1 ? (
            <section data-guide-target="domain-grid" className="mt-4" aria-label="Domain selection">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[18px] font-semibold leading-tight text-[#0B2B1E]">
                  Choose domains
                </h2>
                <span className="font-mono-num rounded-full bg-[#E3EBDD] px-2.5 py-0.5 text-[12px] font-semibold text-[#174832]">
                  {selectedDomains.length} selected
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {DOMAIN_OPTIONS.map((domain) => (
                  <SkillSelectionCard
                    key={domain}
                    domain={domain}
                    selected={selectedDomains.includes(domain)}
                    onToggle={toggleDomain}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            </section>
          ) : (
            <section data-guide-target="experience-options" className="mt-4" aria-label="Current experience level">
              <h2 className="text-[18px] font-semibold leading-tight text-[#0B2B1E]">
                Current experience level
              </h2>
              <div className="mt-3 flex flex-col gap-3">
                {EXPERIENCE_LEVEL_OPTIONS.map((option) => (
                  <ExperienceLevelCard
                    key={option.id}
                    option={option}
                    selected={level === option.id}
                    onSelect={setLevel}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            </section>
          )}
        </motion.div>
      </div>

      <footer className="shrink-0 border-t border-[#174832]/10 bg-[#F5F2E8]/96 px-4 pt-3 pb-[calc(16px+env(safe-area-inset-bottom,0px))] backdrop-blur-xs">
        <div className="flex items-center gap-2.5">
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
              onClick={() => saveInterests(selectedDomains, '', level)}
            >
              Finish setup
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
};
