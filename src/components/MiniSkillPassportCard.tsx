import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import {
  getCachedMiniPassportFaces,
  renderMiniPassportFaces,
  type MiniPassportFaceData,
  type RenderedPassportFaces,
} from '@/utils/miniPassportFaces';
import { cn } from '@/utils/cn';
import { screenLoaders } from '@/utils/routeLoaders';

const LazyLanyard = lazy(screenLoaders.lanyard);

interface MiniSkillPassportCardProps {
  data: MiniPassportFaceData;
  reducedMotion: boolean;
  flipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
}

class LanyardErrorBoundary extends Component<
  { onError: () => void; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

const StaticPassportFallback: React.FC<{
  data: MiniPassportFaceData;
  flipped: boolean;
  onToggleFlip: () => void;
}> = ({ data, flipped, onToggleFlip }) => (
  <div className="flex h-full w-full flex-col items-center justify-start px-3 pb-3 pt-0">
    {/* Short woven strap & graphite ring attached flush to top stage clip */}
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className="h-4 w-4 bg-[#123D2C] shadow-inner" />
      <div className="h-2 w-6 rounded-sm bg-[#4d4f55]" />
      <div className="-mt-0.5 h-2 w-2 rounded-full border-2 border-[#4d4f55]" />
    </div>

    <button
      type="button"
      onClick={onToggleFlip}
      aria-label={
        flipped
          ? 'Showing reverse of Skillinf Skill Passport. Activate to view front.'
          : 'Showing front of Skillinf Skill Passport. Activate to view reverse.'
      }
      className={cn(
        '-mt-1 aspect-[16/10] w-[288px] rounded-[18px] p-3 text-left transition-transform duration-200 cursor-pointer',
        flipped
          ? 'border border-[#DDF69C]/25 bg-[#0B2B1E] text-[#F5F2E8] shadow-[0_14px_28px_rgba(7,31,22,0.34)]'
          : 'border border-[#123D2C]/16 bg-[#F5F2E8] text-[#0B2B1E] shadow-[0_14px_28px_rgba(7,31,22,0.18)]',
      )}
    >
      {!flipped ? (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <BrandMark variant="compact" className="origin-left scale-[0.72]" />
            <div className="text-right">
              <p className="font-mono-num text-[12px] font-semibold leading-tight text-[#1D6844]">
                PASSPORT
              </p>
              <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-[#E2EBDD] px-2 py-0.5 text-[12px] font-semibold leading-tight text-[#0B2B1E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1D6844]" />
                {data.statusLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B2B1E] text-[12px] font-bold text-[#B9ED49]">
              {data.initials}
            </span>
            <div className="min-w-0">
              <p className="font-editorial truncate text-[21px] leading-tight text-[#0B2B1E]">
                {data.name}
              </p>
              <p className="truncate text-[12px] font-semibold text-[#1D6844]">
                {data.domain}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 gap-1 overflow-hidden">
              {data.skills.slice(0, 1).map((skill) => (
                <span
                  key={skill}
                  className="truncate rounded-full bg-[#123D2C] px-2 py-0.5 text-[12px] font-medium text-[#F5F2E8]"
                >
                  {skill}
                </span>
              ))}
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#123D2C]/20 bg-[#E2EBDD] px-2 py-0.5 text-[12px] font-semibold text-[#123D2C]">
              <RotateCw className="h-3 w-3" aria-hidden="true" />
              Flip
            </span>
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between text-[12px]">
          <div className="flex items-center justify-between">
            <span className="font-mono-num text-[12px] font-semibold text-[#DDF69C]">
              SKILL PASSPORT
            </span>
            <span className="font-mono-num rounded-full border border-[#B9ED49]/30 px-2 py-0.5 text-[12px] text-[#DDF69C]">
              SAMPLE
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[12px]">
            <div className="rounded-lg bg-[#F5F2E8]/8 p-1.5">
              <p className="text-[12px] text-[#A9BEA1]">INSTITUTION</p>
              <p className="truncate font-semibold text-[#F5F2E8]">{data.college}</p>
            </div>
            <div className="rounded-lg bg-[#F5F2E8]/8 p-1.5">
              <p className="text-[12px] text-[#A9BEA1]">COMPLETED</p>
              <p className="truncate font-semibold text-[#F5F2E8]">
                {data.completedProjectsText}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#B9ED49]/35 bg-[#123D2C] px-2.5 py-0.5 text-[12px] font-semibold text-[#DDF69C]">
              <RotateCw className="h-3 w-3" aria-hidden="true" />
              Tap to view front
            </span>
          </div>
        </div>
      )}
    </button>
  </div>
);

export const MiniSkillPassportCard: React.FC<MiniSkillPassportCardProps> = ({
  data,
  reducedMotion,
  flipped: controlledFlipped,
  onFlipChange,
}) => {
  const [internalFlipped, setInternalFlipped] = useState(false);
  const flipped = controlledFlipped ?? internalFlipped;

  const setFlipped = (next: boolean) => {
    setInternalFlipped(next);
    onFlipChange?.(next);
  };

  const [faces, setFaces] = useState<RenderedPassportFaces | null>(() =>
    getCachedMiniPassportFaces(data),
  );
  const [deferredReady, setDeferredReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(() => {
    if (typeof document === 'undefined') return true;
    try {
      const testCanvas = document.createElement('canvas');
      return !(
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl')
      );
    } catch {
      return true;
    }
  });

  const {
    name,
    initials,
    domain,
    college,
    completedProjectsText,
    earnedCertificatesText,
    portfolioDestination,
    statusLabel,
    skills,
  } = data;
  const skillsKey = skills.join('|');

  useEffect(() => {
    const timer = window.setTimeout(() => setDeferredReady(true), 220);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let active = true;
    const cached = getCachedMiniPassportFaces({
      name,
      initials,
      domain,
      college,
      completedProjectsText,
      earnedCertificatesText,
      portfolioDestination,
      statusLabel,
      skills: skillsKey ? skillsKey.split('|') : [],
    });
    if (cached) {
      setFaces(cached);
      return () => {
        active = false;
      };
    }
    renderMiniPassportFaces({
      name,
      initials,
      domain,
      college,
      completedProjectsText,
      earnedCertificatesText,
      portfolioDestination,
      statusLabel,
      skills: skillsKey ? skillsKey.split('|') : [],
    }).then((rendered) => {
      if (active) setFaces(rendered);
    });
    return () => {
      active = false;
    };
  }, [
    name,
    initials,
    domain,
    college,
    completedProjectsText,
    earnedCertificatesText,
    portfolioDestination,
    statusLabel,
    skillsKey,
  ]);

  // Respect reduced motion directly with the static matte/satin interactive card; defer 3D init briefly so screen entry never stalls
  const showThreeLanyard = !reducedMotion && !webglFailed && deferredReady && faces !== null;

  return (
    <div className="mx-auto w-full max-w-[344px]">
      <div
        role={showThreeLanyard ? 'button' : undefined}
        tabIndex={showThreeLanyard ? 0 : undefined}
        aria-pressed={showThreeLanyard ? flipped : undefined}
        aria-label={
          showThreeLanyard
            ? flipped
              ? 'Skill Passport reverse side. Press Enter or tap card to view front.'
              : 'Skill Passport front side. Press Enter or tap card to view reverse.'
            : undefined
        }
        onKeyDown={
          showThreeLanyard
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped(!flipped);
                }
              }
            : undefined
        }
        className="relative h-[238px] w-full overflow-hidden rounded-[24px] border border-[#0B2B1E]/12 bg-[#EEF2E7] shadow-[0_10px_22px_rgba(7,31,22,0.08)] focus-visible:ring-2 focus-visible:ring-[#1D6844]"
      >
        {/* Subtle dark anchor notch at top center for lanyard strap origin */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 z-10 h-1 w-9 -translate-x-1/2 rounded-b-full bg-[#0B2B1E]/75"
        />

        {showThreeLanyard ? (
          <LanyardErrorBoundary onError={() => setWebglFailed(true)}>
            <Suspense
              fallback={
                <StaticPassportFallback
                  data={data}
                  flipped={flipped}
                  onToggleFlip={() => setFlipped(!flipped)}
                />
              }
            >
              <LazyLanyard
                orientation="landscape"
                finish="matte"
                cardColor="#F7F5EC"
                strapColor="#123D2C"
                metal="graphite"
                size={0.72}
                strapLength={0.11}
                strapWidth={0.58}
                cornerRadius={0.3}
                gravity={0.58}
                damping={0.86}
                elasticity={0.22}
                breeze={0.04}
                interactive
                intro
                flipped={flipped}
                reducedMotion={reducedMotion}
                onFlipChange={setFlipped}
                onWebGLError={() => setWebglFailed(true)}
                frontImage={faces.frontUrl}
                backImage={faces.backUrl}
                imageFit="cover"
                className="h-full w-full"
              />
            </Suspense>
          </LanyardErrorBoundary>
        ) : (
          <StaticPassportFallback
            data={data}
            flipped={flipped}
            onToggleFlip={() => setFlipped(!flipped)}
          />
        )}
      </div>
    </div>
  );
};
