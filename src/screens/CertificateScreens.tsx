import React, { useState } from 'react';
import { CheckCircle2, Clock, Copy, Download, Share2, ShieldAlert } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { CertificateMiniCard } from '@/components/cards';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  BottomSheet,
  Button,
  StatusBadge,
} from '@/components/ui/Primitives';
import { useAppState } from '@/state/AppStateContext';

/* ----------------------- 24. Certificate Wallet ------------------------- */
export const CertificateWalletScreen: React.FC = () => {
  const { goBack, certificates, navigate, reducedMotion } = useAppState();

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Certificate Wallet"
        subtitle="Demo credentials showcase"
      />

      <main className="device-screen__content px-4 pt-3">
        <div className="si-card-soft rounded-[18px] px-4 py-3 text-[13px] leading-snug text-[#435247]">
          <StatusBadge tone="demo">Sample credentials</StatusBadge>
          <p className="mt-1.5">
            Select any card below to inspect Skillinf’s completion layout using demo IDs.
          </p>
        </div>

        <div className="mt-3.5 flex flex-col gap-3 pb-2">
          {certificates.map((cert) => (
            <CertificateMiniCard
              key={cert.id}
              certificate={cert}
              onOpen={() => navigate('certificate-detail', cert.id)}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

/* ----------------------- 25. Certificate Detail ------------------------- */
export const CertificateDetailScreen: React.FC<{ certId?: string }> = ({ certId }) => {
  const { goBack, certificates, showToast, reducedMotion } = useAppState();
  const cert = certificates.find((c) => c.id === certId) ?? certificates[0];
  const isEarned = cert.status === 'earned-demo';
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Certificate Preview"
        subtitle="Sample / Demo Credential"
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Paper-like editorial certificate card */}
        <article
          aria-label="Sample certificate preview"
          className="relative overflow-hidden rounded-[26px] border-2 border-[#143A2B]/20 bg-[#F8F7F0] p-5 shadow-[0_14px_34px_rgba(16,48,34,0.1)]"
        >
          <div className="rounded-[18px] border border-[#0B2B1E]/14 p-4">
            <div className="flex items-center justify-between gap-2">
              <BrandMark className="[&_img]:h-[26px]" />
              <StatusBadge tone={isEarned ? 'success' : 'warning'}>
                {isEarned ? 'Demo Earned' : 'Preview Only'}
              </StatusBadge>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[12px] font-semibold text-[#536258]">
                  Presented to (Sample)
                </p>
                <h2 className="si-display-l mt-1 text-[#0B2B1E]">
                  {cert.recipientName}
                </h2>
              </div>
              {isEarned ? (
                <InfiCharacter
                  pose="celebrate"
                  size="sm"
                  reducedMotion={reducedMotion}
                  decorative
                />
              ) : (
                <Clock className="h-8 w-8 text-[#6D4C0D]" aria-hidden="true" />
              )}
            </div>

            <p className="mt-3 text-[13px] text-[#435247]">
              For completing practical deliverables in:
            </p>
            <p className="si-editorial-h1 mt-1 text-[#0B2B1E]">
              {cert.programTitle}
            </p>

            {/* Sample Fake Verification Strip */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-[14px] bg-[#E3EBDD]/75 p-3">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#43564A]">
                  Sample Verification ID (Not live)
                </p>
                <p className="font-mono-num truncate text-[12.5px] font-bold text-[#143A2B]">
                  {cert.sampleVerificationCode}
                </p>
              </div>
              {/* Crisp decorative fake sample QR grid */}
              <svg
                viewBox="0 0 36 36"
                className="h-11 w-11 shrink-0 rounded-lg bg-[#F8F7F0] p-1"
                aria-label="Decorative sample QR code"
              >
                <rect x="2" y="2" width="10" height="10" rx="2" fill="#143A2B" />
                <rect x="24" y="2" width="10" height="10" rx="2" fill="#143A2B" />
                <rect x="2" y="24" width="10" height="10" rx="2" fill="#143A2B" />
                <rect x="15" y="5" width="6" height="4" fill="#2F6545" />
                <rect x="15" y="14" width="7" height="7" rx="1.5" fill="#143A2B" />
                <rect x="25" y="16" width="8" height="4" fill="#2F6545" />
                <rect x="16" y="25" width="9" height="8" rx="1.5" fill="#143A2B" />
              </svg>
            </div>
          </div>
        </article>

        <div className="si-mint-panel mt-3 flex items-start gap-2.5 rounded-[16px] p-3 text-[12.5px] text-[#43564A]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6545]" aria-hidden="true" />
          <span>
            This credential preview uses local prototype data and is not verified against
            Skillinf’s live verification registry.
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 pb-2">
          <Button variant="primary" fullWidth onClick={() => setShareOpen(true)}>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share demo preview
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={() =>
              showToast('Demo PDF export simulated locally', 'success')
            }
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Save sample PDF
          </Button>
        </div>
      </main>

      <BottomSheet
        open={shareOpen}
        onOpenChange={setShareOpen}
        title="Share certificate preview"
        description="Prototype share sheet (sample link only)"
        reducedMotion={reducedMotion}
      >
        <div className="flex flex-col gap-3">
          <div className="rounded-[14px] border border-[#143A2B]/14 bg-[#F3F1E7] p-3">
            <p className="text-[11px] font-semibold text-[#55645A]">Sample link</p>
            <p className="font-mono-num mt-0.5 truncate text-[12.5px] text-[#143A2B]">
              https://skillinf.example/demo-verify/{cert.sampleVerificationCode}
            </p>
          </div>
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              setShareOpen(false);
              showToast('Sample verification link copied', 'success');
            }}
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            Copy sample link
          </Button>
          <div className="flex items-center gap-2 text-[12.5px] text-[#43564A]">
            <CheckCircle2 className="h-4 w-4 text-[#2F6545]" aria-hidden="true" />
            <span>Badge displays clear “Demo” context when shared.</span>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
};
