import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import {
  renderMiniPassportFaces,
  type MiniPassportFaceData,
  type RenderedPassportFaces,
} from '@/utils/miniPassportFaces';
import { cn } from '@/utils/cn';

const LazyLanyard = lazy(() => import('@/components/lanyard/Lanyard'));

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
  <div className="flex h-full w-full flex-col items-center justify-center px-3 py-2">
    {/* Short woven strap & graphite ring detail matching 3D geometry */}
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className="h-5 w-4 rounded-t-sm bg-[#123D2C] shadow-inner" />
      <div className="h-2.5 w-6 rounded-sm bg-[#4d4f55]" />
      <div className="-mt-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#4d4f55]" />
    </div>

    <button
      type="button"
      onClick={onToggleFlip}
      aria-label={
        flipped
          ? 'Showing back of Skillinf Mini Passport. Activate to show front.'
          : 'Showing front of Skillinf Mini Passport. Activate to show back.'
      }
      className={cn(
        '-mt-1 aspect-[225/160] w-[238px] rounded-[18px] p-3.5 text-left transition-transform duration-200 cursor-pointer',
        flipped
          ? 'border border-[#DDF69C]/25 bg-[#0B2B1E] text-[#F5F2E8] shadow-[0_14px_28px_rgba(7,31,22,0.34)]'
          : 'border border-[#123D2C]/16 bg-[#F5F2E8] text-[#0B2B1E] shadow-[0_14px_28px_rgba(7,31,22,0.18)]',
      )}
    >
      {!flipped ? (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-2 pt-1">
            <BrandMark variant="compact" className="origin-left scale-[0.72]" />
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E2EBDD] px-2 py-0.5 text-[10px] font-semibold text-[#0B2B1E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D6844]" />
              {data.statusLabel}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B2B1E] text-[12px] font-bold text-[#B9ED49]">
              {data.initials}
            </span>
            <div className="min-w-0">
              <p className="font-editorial truncate text-[21px] leading-tight text-[#0B2B1E]">
                {data.name}
              </p>
              <p className="truncate text-[11px] font-semibold text-[#1D6844]">
                {data.domain}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {data.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-[#123D2C] px-2 py-0.5 text-[10px] font-medium text-[#F5F2E8]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between text-[11px]">
          <div className="flex items-center justify-between pt-1">
            <span className="font-mono-num text-[10px] font-semibold text-[#DDF69C]">
              MINI PASSPORT
            </span>
            <span className="font-mono-num rounded-full border border-[#B9ED49]/30 px-2 py-0.5 text-[9.5px] text-[#DDF69C]">
              SAMPLE
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10.5px]">
            <div className="rounded-lg bg-[#F5F2E8]/8 p-1.5">
              <p className="text-[9px] text-[#A9BEA1]">INSTITUTION</p>
              <p className="truncate font-semibold text-[#F5F2E8]">{data.college}</p>
            </div>
            <div className="rounded-lg bg-[#F5F2E8]/8 p-1.5">
              <p className="text-[9px] text-[#A9BEA1]">BUILDS</p>
              <p className="truncate font-semibold text-[#F5F2E8]">
                {data.completedProjectsText}
              </p>
            </div>
            <div className="rounded-lg bg-[#F5F2E8]/8 p-1.5">
              <p className="text-[9px] text-[#A9BEA1]">CERTIFICATES</p>
              <p className="truncate font-semibold text-[#F5F2E8]">
                {data.earnedCertificatesText}
              </p>
            </div>
            <div className="rounded-lg bg-[#F5F2E8]/8 p-1.5">
              <p className="text-[9px] text-[#A9BEA1]">PORTFOLIO</p>
              <p className="truncate font-semibold text-[#F5F2E8]">
                {data.portfolioDestination.replace(/^https?:\/\//, '')}
              </p>
            </div>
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

  const [faces, setFaces] = useState<RenderedPassportFaces | null>(null);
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
    let active = true;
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

  const showThreeLanyard = !webglFailed && faces !== null;

  return (
    <div className="mx-auto w-full max-w-[320px]">
      <div
        className="relative h-[244px] w-full overflow-hidden rounded-[24px] border border-[#0B2B1E]/12 bg-[radial-gradient(ellipse_at_50%_18%,rgba(185,237,73,0.16),rgba(226,235,221,0.72)_58%,rgba(245,242,232,0.95))] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_12px_28px_rgba(7,31,22,0.08)]"
        aria-label="Skillinf Mini Passport interactive 3D credential"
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
                finish="glossy"
                cardColor="#F5F2E8"
                strapColor="#123D2C"
                metal="graphite"
                size={0.62}
                strapLength={0.16}
                strapWidth={0.6}
                cornerRadius={0.34}
                gravity={0.62}
                damping={0.76}
                elasticity={0.28}
                breeze={0.11}
                interactive={!reducedMotion}
                intro={!reducedMotion}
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

      {/* Accessible Flip Control + Interaction Cue */}
      <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
        <p className="text-[12px] font-medium text-[#435247]">
          {webglFailed || reducedMotion
            ? 'Tap card or button to flip'
            : 'Drag to swing · Tap card to flip'}
        </p>
        <button
          type="button"
          onClick={() => setFlipped(!flipped)}
          aria-pressed={flipped}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-[#0B2B1E]/16 bg-[#F9F7F0] px-3 text-[12px] font-semibold text-[#0B2B1E] hover:bg-[#E2EBDD] cursor-pointer"
        >
          <RotateCw
            className={cn(
              'h-3.5 w-3.5 transition-transform duration-200',
              flipped && 'rotate-180',
            )}
            aria-hidden="true"
          />
          <span>{flipped ? 'Show front' : 'Flip to back'}</span>
        </button>
      </div>
    </div>
  );
};
