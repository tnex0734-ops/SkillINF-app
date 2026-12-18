import React, { useState } from 'react';
import { CheckCircle2, Download, Share2, ShieldAlert } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { CertificateMiniCard } from '@/components/cards';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  BottomSheet,
  Button,
  StatusBadge,
} from '@/components/ui/Primitives';
import { CERTIFICATE_ART_ASSETS } from '@/data/assets';
import { useAppState } from '@/state/AppStateContext';

/* ----------------------- 24. Certificate Wallet ------------------------- */
export const CertificateWalletScreen: React.FC = () => {
  const { goBack, certificates, navigate, showToast, reducedMotion } = useAppState();
  const earned = certificates.filter((c) => c.status === 'earned-demo');
  const inProgress = certificates.filter((c) => c.status !== 'earned-demo');

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Certificate Wallet"
        subtitle="Credentials & active tracks"
      />

      <main className="device-screen__content px-4 pt-3">
        <div className="si-card-soft rounded-[16px] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#435247]">
          <StatusBadge tone="demo">Sample credentials</StatusBadge>
          <p className="mt-1">
            Local prototype records — not linked to a live verification registry.
          </p>
        </div>

        {/* Group 1: Earned certificates */}
        <section data-guide-target="certificate-wallet" className="mt-4" aria-label="Earned certificates">
          <div className="flex items-center justify-between gap-2">
            <h2 className="si-h4 text-[#0B2B1E]">Earned certificates</h2>
            <span className="font-mono-num text-[12px] font-medium text-[#536258]">
              {earned.length}
            </span>
          </div>

          <div data-guide-target="certificate-items" className="mt-2.5 flex flex-col gap-3">
            {earned.length > 0 ? (
              earned.map((cert) => (
                <CertificateMiniCard
                  key={cert.id}
                  certificate={cert}
                  onOpen={() => navigate('certificate-detail', cert.id)}
                  onDownload={() => showToast('Demo PDF export simulated locally', 'success')}
                  reducedMotion={reducedMotion}
                />
              ))
            ) : (
              <div className="flex items-center gap-3 rounded-[22px] border border-[#0B2B1E]/12 bg-[#FAF8F2] p-4">
                <div className="flex h-[74px] w-[92px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-[#E3EBDD]/75 p-1.5">
                  <img
                    src={CERTIFICATE_ART_ASSETS.walletIllustration}
                    alt=""
                    aria-hidden="true"
                    width={720}
                    height={460}
                    className="h-full w-full object-contain opacity-85"
                  />
                </div>
                <p className="text-[13px] leading-[1.4] text-[#435247]">
                  Complete a learning track and project review to unlock your first certificate preview.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Group 2: In-progress learning or internships (never labelled certificates) */}
        {inProgress.length > 0 && (
          <section className="mt-5 pb-3" aria-label="In progress programmes">
            <div className="flex items-center justify-between gap-2">
              <h2 className="si-h4 text-[#0B2B1E]">In progress</h2>
              <span className="font-mono-num text-[12px] font-medium text-[#536258]">
                {inProgress.length}
              </span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-[#536258]">
              Complete module deliverables to unlock a completion certificate.
            </p>
            <div className="mt-2 flex flex-col gap-2.5">
              {inProgress.map((item) => (
                <CertificateMiniCard
                  key={item.id}
                  certificate={item}
                  onOpen={() => navigate('learning-module')}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

/* ----------------------- 25. Certificate Detail ------------------------- */
export const CertificateDetailScreen: React.FC<{ certId?: string }> = ({ certId }) => {
  const { goBack, certificates, showToast, reducedMotion } = useAppState();
  const cert =
    certificates.find((c) => c.id === certId && c.status === 'earned-demo') ??
    certificates.find((c) => c.status === 'earned-demo') ??
    certificates[0];
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title="Certificate Detail"
        subtitle="Formal credential preview"
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Formal landscape certificate frame using container-scaled geometry so small desktop shells stay collision-free */}
        <article
          aria-label="Formal certificate preview"
          className="overflow-hidden rounded-[22px] border border-[#0B2B1E]/18 bg-[#FAF8F0] shadow-[0_14px_34px_rgba(16,48,34,0.1)]"
        >
          <div data-guide-target="certificate-preview" className="relative @container">
            <img
              src={CERTIFICATE_ART_ASSETS.formalFrame}
              alt=""
              aria-hidden="true"
              width={1200}
              height={840}
              className="pointer-events-none block aspect-[10/7] w-full object-fill"
            />

            {/* Top header corners proportionally positioned below lime corner brackets and clear of center medallion */}
            <div className="pointer-events-none absolute top-[15.2%] right-[10%] left-[10%] flex items-center justify-between gap-2">
              <BrandMark
                variant="compact"
                className="[&_img]:h-[clamp(11px,4.2cqw,16px)] [&_img]:w-auto"
              />
              <span className="text-[clamp(9px,2.8cqw,11.5px)] font-semibold uppercase tracking-[0.06em] text-[#1D6844]">
                {cert.issuer}
              </span>
            </div>

            {/* Central manuscript area scaled in cqw so text never clips or collides at narrow desktop scales */}
            <div className="absolute inset-x-[13.5%] top-[27%] bottom-[21.5%] flex flex-col items-center justify-center gap-[0.8cqw] text-center">
              <p className="text-[clamp(9px,2.8cqw,11.5px)] font-semibold uppercase tracking-[0.06em] leading-none text-[#1D6844]">
                Certificate of Completion
              </p>
              <h2 className="font-editorial max-w-full truncate text-[clamp(18px,6.8cqw,27px)] leading-[1.05] text-[#0B2B1E]">
                {cert.recipientName}
              </h2>
              <p className="text-[clamp(9.5px,3cqw,12px)] leading-[1.15] text-[#435247]">
                Awarded for completing
              </p>
              <p className="line-clamp-2 max-w-[92%] text-[clamp(11px,3.7cqw,14.5px)] font-semibold leading-[1.18] text-[#0B2B1E]">
                {cert.programTitle}
              </p>
              <p className="text-[clamp(8.5px,2.7cqw,11px)] leading-[1.15] text-[#536258]">
                {cert.issuedDateLabel}
              </p>
            </div>
          </div>

          {/* Clean credential metadata footer below seal artwork */}
          <div data-guide-target="certificate-metadata" className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0B2B1E]/12 bg-[#F5F2E8] px-4 py-2.5 text-[12px] text-[#435247]">
            <span>Issued: {cert.issuedDateLabel}</span>
            {cert.verificationUrl ? (
              <a
                href={cert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center gap-1 font-semibold text-[#1D6844] underline"
              >
                Verify credential
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              <span className="font-medium text-[#536258]">Demo preview record</span>
            )}
          </div>
        </article>

        {/* Single honest prototype disclosure outside formal frame */}
        <div className="si-mint-panel mt-3 flex items-start gap-2.5 rounded-[16px] p-3 text-[12.5px] text-[#43564A]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6844]" aria-hidden="true" />
          <span>
            Sample preview generated from local prototype progress. Verified credential IDs and
            external QR links apply only when live programme certification is enabled.
          </span>
        </div>

        <div data-guide-target="certificate-actions" className="mt-4 flex flex-col gap-2.5 pb-3">
          <Button
            variant="primary"
            fullWidth
            onClick={() => showToast('Demo PDF export simulated locally', 'success')}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PDF (Demo)
          </Button>
          <Button variant="secondary" fullWidth onClick={() => setShareOpen(true)}>
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Share credential summary
          </Button>
        </div>
      </main>

      <BottomSheet
        open={shareOpen}
        onOpenChange={setShareOpen}
        title="Share credential summary"
        description="Local prototype preview — no live verification URL is claimed"
        reducedMotion={reducedMotion}
      >
        <div className="flex flex-col gap-3">
          <div className="rounded-[14px] border border-[#143A2B]/14 bg-[#F3F1E7] p-3 text-[13px] text-[#18251E]">
            <p className="font-semibold text-[#0B2B1E]">{cert.programTitle}</p>
            <p className="mt-0.5 text-[#435247]">
              Recipient: {cert.recipientName} · {cert.issuer} ({cert.issuedDateLabel})
            </p>
          </div>
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              setShareOpen(false);
              showToast('Credential summary copied (Demo)', 'success');
            }}
          >
            Copy summary text
          </Button>
          <div className="flex items-center gap-2 text-[12.5px] text-[#43564A]">
            <CheckCircle2 className="h-4 w-4 text-[#1D6844]" aria-hidden="true" />
            <span>Keeps sample status transparent when sharing.</span>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
};
