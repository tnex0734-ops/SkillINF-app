import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AuthField } from '@/components/auth/AuthField';
import { BrandMark } from '@/components/BrandMark';
import { FeatureDeck } from '@/components/FeatureDeck';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ExperienceLevelCard } from '@/components/onboarding/ExperienceLevelCard';
import { SkillSelectionCard } from '@/components/onboarding/SkillSelectionCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Button } from '@/components/ui/Primitives';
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
function validateSignInField(
  field: 'identifier' | 'password',
  value: string,
): string | undefined {
  if (field === 'identifier') {
    const trimmed = value.trim();
    if (!trimmed || (!trimmed.includes('@') && trimmed.length < 8)) {
      return 'Enter a valid email address or 10-digit mobile number.';
    }
    return undefined;
  }
  if (value.trim().length < 6) {
    return 'Password must be at least 6 characters.';
  }
  return undefined;
}

export const SignInScreen: React.FC = () => {
  const { goBack, navigate, signInDemo, student, reducedMotion } = useAppState();
  const [identifier, setIdentifier] = useState(student.email);
  const [password, setPassword] = useState('SkillinfDemo#26');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState<{ identifier?: boolean; password?: boolean }>({});
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const [shakeFields, setShakeFields] = useState<{ identifier?: boolean; password?: boolean }>({});
  const shakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const triggerShake = (targets: { identifier?: boolean; password?: boolean }) => {
    if (reducedMotion) return;
    setShakeFields({});
    window.requestAnimationFrame(() => {
      setShakeFields(targets);
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = window.setTimeout(() => setShakeFields({}), 260);
    });
  };

  const handleIdentifierChange = (nextVal: string) => {
    setIdentifier(nextVal);
    if (errors.identifier && !validateSignInField('identifier', nextVal)) {
      setErrors((prev) => ({ ...prev, identifier: undefined }));
    }
    if (touched.identifier) {
      setTouched((prev) => ({ ...prev, identifier: false }));
    }
  };

  const handlePasswordChange = (nextVal: string) => {
    setPassword(nextVal);
    if (errors.password && !validateSignInField('password', nextVal)) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
    if (touched.password) {
      setTouched((prev) => ({ ...prev, password: false }));
    }
  };

  const handleBlur = (field: 'identifier' | 'password') => {
    const val = field === 'identifier' ? identifier : password;
    const msg = validateSignInField(field, val);
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: msg }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const idErr = validateSignInField('identifier', identifier);
    const pwErr = validateSignInField('password', password);
    const cleanedErrors: { identifier?: string; password?: string } = {};
    if (idErr) cleanedErrors.identifier = idErr;
    if (pwErr) cleanedErrors.password = pwErr;

    setTouched({ identifier: true, password: true });
    setErrors(cleanedErrors);

    if (Object.keys(cleanedErrors).length > 0) {
      triggerShake({
        identifier: Boolean(cleanedErrors.identifier),
        password: Boolean(cleanedErrors.password),
      });
      const firstId = cleanedErrors.identifier ? 'signin-identifier' : 'signin-password';
      document.getElementById(firstId)?.focus();
      return;
    }

    signInDemo(identifier.trim());
  };

  return (
    <div className="device-screen si-auth-screen flex flex-col bg-[#F5F2E8]">
      <img
        src="/assets/auth/login-organic-waves.svg"
        alt=""
        aria-hidden="true"
        width={390}
        height={844}
        decoding="async"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-fill select-none"
      />

      <div className="device-screen__content device-screen__content--no-nav relative z-10 flex flex-col px-5 pt-[max(114px,calc(var(--si-statusbar-reserve,0px)+env(safe-area-inset-top,0px)+82px))] pb-24">
        <header className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0B2B1E]/14 bg-[#F9F7F0]/90 text-[#0B2B1E] transition-colors hover:bg-[#E2EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174832] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <BrandMark variant="compact" />
          <span className="h-11 w-11 shrink-0" aria-hidden="true" />
        </header>

        <div className="mt-5">
          <h1 className="si-display-l text-[#0B2B1E]">Welcome back.</h1>
          <p className="mt-1.5 text-[14px] leading-[1.45] text-[#435247]">
            Continue your learning journey.
          </p>
        </div>

        <form
          data-guide-target="auth-form"
          onSubmit={handleSubmit}
          noValidate
          className="si-auth-form mt-5 flex flex-col gap-3"
        >
          <AuthField
            id="signin-identifier"
            label="Email or mobile number"
            leadingIcon="mail"
            type="email"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="email"
            spellCheck={false}
            value={identifier}
            onChange={(e) => handleIdentifierChange(e.target.value)}
            onBlur={() => handleBlur('identifier')}
            placeholder="student@college.edu"
            error={errors.identifier}
            valid={Boolean(
              touched.identifier &&
                !errors.identifier &&
                !validateSignInField('identifier', identifier),
            )}
            shake={Boolean(shakeFields.identifier)}
          />

          <AuthField
            id="signin-password"
            label="Password"
            leadingIcon="lock"
            isPassword
            showPassword={showPassword}
            onTogglePassword={() => setShowPassword((v) => !v)}
            autoComplete="current-password"
            value={password}
            onChange={(e) => handlePasswordChange(e.target.value)}
            onBlur={() => handleBlur('password')}
            placeholder="Enter your password"
            error={errors.password}
            valid={Boolean(
              touched.password &&
                !errors.password &&
                !validateSignInField('password', password),
            )}
            shake={Boolean(shakeFields.password)}
          />

          <div data-guide-target="auth-primary-action" className="pt-1.5">
            <Button type="submit" variant="primary" fullWidth>
              Continue to Skillinf
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </form>

        <div className="mt-5 flex flex-col items-center gap-2 text-center">
          <button
            type="button"
            onClick={() => {
              setIdentifier(student.email);
              setPassword('SkillinfDemo#26');
              setErrors({});
              setTouched({ identifier: true, password: true });
            }}
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#174832]/22 bg-[#F9F7F0]/86 px-4 text-[13px] font-medium text-[#174832] transition-colors hover:bg-[#E2EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174832] cursor-pointer"
          >
            Fill sample credentials (Demo)
          </button>

          <p className="text-[12px] text-[#536258]">
            Local demo preview only · No server authentication.
          </p>

          <p className="text-[14px] text-[#435247]">
            New to Skillinf?{' '}
            <button
              type="button"
              onClick={() => navigate('create-account')}
              className="inline-flex min-h-[44px] items-center rounded px-1 font-semibold text-[#174832] underline underline-offset-4 hover:text-[#0B2B1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174832] cursor-pointer"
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
function validateSignupField(
  field: 'name' | 'email' | 'college' | 'password',
  value: string,
): string | undefined {
  if (field === 'name') {
    return value.trim().length < 2 ? 'Please enter your full name.' : undefined;
  }
  if (field === 'email') {
    return !value.includes('@') || !value.includes('.')
      ? 'Enter a valid email address.'
      : undefined;
  }
  if (field === 'password') {
    return value.length < 8
      ? 'Use at least 8 characters for your demo password.'
      : undefined;
  }
  return undefined;
}

export const CreateAccountScreen: React.FC = () => {
  const { goBack, navigate, createAccountDemo, reducedMotion } = useAppState();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [consent, setConsent] = useState(true);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shakeFields, setShakeFields] = useState<Record<string, boolean>>({});
  const shakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const triggerShake = (targets: Record<string, boolean>) => {
    if (reducedMotion) return;
    setShakeFields({});
    window.requestAnimationFrame(() => {
      setShakeFields(targets);
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = window.setTimeout(() => setShakeFields({}), 260);
    });
  };

  const handleFieldChange = (
    field: 'name' | 'email' | 'college' | 'password',
    value: string,
  ) => {
    if (field === 'name') setName(value);
    if (field === 'email') setEmail(value);
    if (field === 'college') setCollege(value);
    if (field === 'password') setPassword(value);

    if (errors[field] && !validateSignupField(field, value)) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (touched[field]) {
      setTouched((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleFieldBlur = (field: 'name' | 'email' | 'college' | 'password') => {
    const val =
      field === 'name'
        ? name
        : field === 'email'
          ? email
          : field === 'college'
            ? college
            : password;
    const msg = validateSignupField(field, val);
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) {
        next[field] = msg;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    const nameErr = validateSignupField('name', name);
    const emailErr = validateSignupField('email', email);
    const passErr = validateSignupField('password', password);
    if (nameErr) next.name = nameErr;
    if (emailErr) next.email = emailErr;
    if (passErr) next.password = passErr;
    if (!consent) {
      next.consent = 'Please acknowledge that this prototype uses local sample data.';
    }

    setTouched({ name: true, email: true, college: Boolean(college.trim()), password: true });
    setErrors(next);

    if (Object.keys(next).length > 0) {
      triggerShake({
        name: Boolean(next.name),
        email: Boolean(next.email),
        password: Boolean(next.password),
      });
      const firstId = next.name
        ? 'reg-name'
        : next.email
          ? 'reg-email'
          : next.password
            ? 'reg-password'
            : 'reg-consent';
      document.getElementById(firstId)?.focus();
      return;
    }

    createAccountDemo({ name, email, college });
  };

  return (
    <div className="device-screen si-auth-screen flex flex-col bg-[#F5F2E8]">
      <img
        src="/assets/auth/signup-infinity-contours.svg"
        alt=""
        aria-hidden="true"
        width={390}
        height={844}
        decoding="async"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover select-none"
      />

      <header className="device-safe-top relative z-10 flex shrink-0 items-center justify-between gap-2 px-4 pt-2 pb-2">
        <button
          type="button"
          onClick={goBack}
          aria-label="Go back"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#0B2B1E]/14 bg-[#F9F7F0]/92 text-[#0B2B1E] transition-colors hover:bg-[#E2EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174832] cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <BrandMark variant="compact" />
        <span className="h-12 w-12 shrink-0" aria-hidden="true" />
      </header>

      <div className="device-screen__content device-screen__content--no-nav relative z-10 px-5 pt-2 pb-10">
        <div>
          <h1 className="si-display-l text-[#0B2B1E]">Create account</h1>
          <p className="mt-1 text-[13px] font-medium text-[#435247]">
            Step 1 of onboarding
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2" aria-hidden="true">
            <span className="h-1.5 rounded-full bg-[#7DB331]" />
            <span className="h-1.5 rounded-full bg-[#D8DED0]" />
            <span className="h-1.5 rounded-full bg-[#D8DED0]" />
          </div>
          <h2 className="font-editorial mt-3.5 text-[24px] leading-[1.15] text-[#174832]">
            Start your track.
          </h2>
          <p className="mt-1 text-[13.5px] leading-[1.45] text-[#435247]">
            Set up your student Skill Passport for this local preview.
          </p>
        </div>

        <form
          data-guide-target="account-form"
          onSubmit={handleCreate}
          noValidate
          className="si-auth-form mt-4 flex flex-col gap-3"
        >
          <AuthField
            id="reg-name"
            label="Full name"
            leadingIcon="user"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            onBlur={() => handleFieldBlur('name')}
            placeholder="e.g. Arjun Sharma"
            error={errors.name}
            valid={Boolean(
              touched.name && !errors.name && !validateSignupField('name', name),
            )}
            shake={Boolean(shakeFields.name)}
          />

          <AuthField
            id="reg-email"
            label="Email address"
            leadingIcon="mail"
            type="email"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="email"
            spellCheck={false}
            value={email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            onBlur={() => handleFieldBlur('email')}
            placeholder="name@college.edu"
            error={errors.email}
            valid={Boolean(
              touched.email && !errors.email && !validateSignupField('email', email),
            )}
            shake={Boolean(shakeFields.email)}
          />

          <AuthField
            id="reg-college"
            label="College / Institute (optional)"
            leadingIcon="building"
            type="text"
            value={college}
            onChange={(e) => handleFieldChange('college', e.target.value)}
            onBlur={() => handleFieldBlur('college')}
            placeholder="e.g. Sreenidhi Institute"
            hint="Shown on your Skill Passport & Connect preview."
            valid={Boolean(touched.college && college.trim().length > 0)}
          />

          <AuthField
            id="reg-password"
            label="Password"
            leadingIcon="lock"
            isPassword
            showPassword={showPassword}
            onTogglePassword={() => setShowPassword((v) => !v)}
            autoComplete="new-password"
            value={password}
            onChange={(e) => handleFieldChange('password', e.target.value)}
            onBlur={() => handleFieldBlur('password')}
            placeholder="Minimum 8 characters"
            error={errors.password}
            hint={
              password.length >= 8
                ? 'Length check passed (8+ chars).'
                : 'Minimum 8 characters.'
            }
            valid={Boolean(
              touched.password &&
                !errors.password &&
                !validateSignupField('password', password),
            )}
            shake={Boolean(shakeFields.password)}
          />

          <div>
            <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[16px] border border-[#143A2B]/14 bg-[#E2EBDD]/60 p-3 text-[13px] leading-[1.4] text-[#1C241E]">
              <input
                id="reg-consent"
                type="checkbox"
                checked={consent}
                aria-invalid={errors.consent ? 'true' : undefined}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setConsent(checked);
                  if (checked && errors.consent) {
                    setErrors((prev) => {
                      const next = { ...prev };
                      delete next.consent;
                      return next;
                    });
                  }
                }}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#174832]"
              />
              <span>
                I understand this is an interactive frontend prototype storing session data
                locally only.
              </span>
            </label>
            {errors.consent && (
              <p role="alert" className="si-auth-error mt-1.5">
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
          <p className="text-[14px] text-[#435247]">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('sign-in')}
              className="inline-flex min-h-[44px] items-center rounded px-1 font-semibold text-[#174832] underline underline-offset-4 hover:text-[#0B2B1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174832] cursor-pointer"
            >
              Sign in
            </button>
          </p>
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
