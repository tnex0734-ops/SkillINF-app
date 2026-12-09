import React, { useState } from 'react';
import * as Switch from '@radix-ui/react-switch';
import {
  Award,
  ChevronRight,
  Copy,
  ExternalLink,
  LifeBuoy,
  LogOut,
  Pencil,
  RotateCcw,
  Share2,
  Sliders,
} from 'lucide-react';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  BottomSheet,
  Button,
  FormField,
  SectionHeader,
  StatusBadge,
} from '@/components/ui/Primitives';
import { useAppState } from '@/state/AppStateContext';

/* ---------------------- 26. Profile / Skill Passport -------------------- */
export const ProfileScreen: React.FC = () => {
  const {
    student,
    unreadCount,
    navigate,
    updateStudentBio,
    certificates,
    manualReducedMotion,
    setManualReducedMotion,
    reducedMotion,
    resetAllDemoData,
    signOutDemo,
    showToast,
  } = useAppState();

  const [editOpen, setEditOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [bioDraft, setBioDraft] = useState(student.bio);
  const [availDraft, setAvailDraft] = useState(student.availability);

  const initials = student.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const earnedCount = certificates.filter((c) => c.status === 'earned-demo').length;

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        title="Profile"
        subtitle="Skill Passport (Sample)"
        unreadNotifications={unreadCount}
        onOpenNotifications={() => navigate('notifications')}
        onOpenGuide={() => navigate('infi-guide')}
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Identity Hero Card */}
        <section className="si-hero-gloss si-dark-surface rounded-[26px] p-4.5 text-[#F3F1E7]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#C9EC50] font-display text-[19px] font-bold text-[#0B241A]">
                {initials}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h2 className="font-display truncate text-[19px] font-bold">
                    {student.name}
                  </h2>
                  <span className="rounded-full bg-[#F3F1E7]/14 px-2 py-0.5 text-[11px] font-semibold text-[#D8F36F]">
                    Sample
                  </span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-[#D4E1CD]">{student.college}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setBioDraft(student.bio);
                setAvailDraft(student.availability);
                setEditOpen(true);
              }}
              aria-label="Edit profile bio and availability"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3F1E7]/14 text-[#F3F1E7] hover:bg-[#F3F1E7]/22 cursor-pointer"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-[13.5px] leading-relaxed text-[#D4E1CD]">
            {student.bio}
          </p>
          <p className="mt-2 text-[12px] font-medium text-[#A9BEA1]">
            Availability: {student.availability}
          </p>

          <div className="mt-4 flex gap-2">
            <Button
              variant="primary"
              size="sm"
              className="flex-1"
              onClick={() => setPassportOpen(true)}
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share Skill Passport
            </Button>
          </div>
        </section>

        {/* Domains & Skills */}
        <section className="si-ivory-card mt-4 rounded-[22px] p-4">
          <SectionHeader title="Domains & skills" />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {student.interests.map((dom) => (
              <StatusBadge key={dom} tone="lime">
                {dom}
              </StatusBadge>
            ))}
            {student.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#143A2B]/14 bg-[#F3F1E7] px-2.5 py-1 text-[12px] font-medium text-[#18251E]"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Portfolio Links */}
          <div className="mt-3.5 flex flex-col gap-1.5 border-t border-[#143A2B]/10 pt-3">
            {student.portfolioLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() =>
                  showToast(`Sample link preview: ${link.url}`, 'info')
                }
                className="flex min-h-[42px] items-center justify-between rounded-[12px] px-2.5 text-left text-[13.5px] font-semibold text-[#143A2B] hover:bg-[#E3EBDD]/70 cursor-pointer"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-4 w-4 text-[#2F6545]" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>

        {/* Completed Work & Certificates */}
        <section className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => navigate('certificates')}
            className="si-ivory-card si-hover-lift flex items-center justify-between gap-3 rounded-[20px] p-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3EBDD] text-[#143A2B]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-[15px] font-bold text-[#143A2B]">
                  Certificates & completed builds
                </p>
                <p className="text-[12.5px] text-[#43564A]">
                  {earnedCount} demo credential earned · Week 2 project active
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#55645A]" aria-hidden="true" />
          </button>

          {/* Support lives inside Profile */}
          <button
            type="button"
            onClick={() => navigate('support')}
            className="si-ivory-card si-hover-lift flex items-center justify-between gap-3 rounded-[20px] p-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3EBDD] text-[#143A2B]">
                <LifeBuoy className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-[15px] font-bold text-[#143A2B]">
                  Help & Support
                </p>
                <p className="text-[12.5px] text-[#43564A]">
                  FAQs, safety info, and issue form
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#55645A]" aria-hidden="true" />
          </button>
        </section>

        {/* Accessibility & Prototype Controls */}
        <section className="si-mint-panel mt-4 rounded-[22px] p-4 pb-4" aria-label="Prototype preferences">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#143A2B]">
            <Sliders className="h-4 w-4 text-[#2F6545]" aria-hidden="true" />
            <span>Accessibility & Demo Controls</span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-[16px] bg-[#F8F7F0] px-3.5 py-2.5">
            <div className="min-w-0">
              <label
                htmlFor="reduced-motion-switch"
                className="block text-[13.5px] font-semibold text-[#143A2B]"
              >
                Reduced motion preview
              </label>
              <p className="text-[11.5px] text-[#43564A]">
                Also honors OS prefers-reduced-motion
              </p>
            </div>
            <Switch.Root
              id="reduced-motion-switch"
              checked={manualReducedMotion}
              onCheckedChange={setManualReducedMotion}
              className="relative h-7 w-12 shrink-0 rounded-full border border-[#143A2B]/20 bg-[#D4E1CD] transition-colors data-[state=checked]:bg-[#143A2B] cursor-pointer"
            >
              <Switch.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-[#F8F7F0] shadow transition-transform data-[state=checked]:translate-x-6 data-[state=checked]:bg-[#C9EC50]" />
            </Switch.Root>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button variant="secondary" size="sm" onClick={resetAllDemoData}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset demo
            </Button>
            <Button variant="ghost" size="sm" onClick={signOutDemo}>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Welcome screen
            </Button>
          </div>
        </section>
      </main>

      {/* Edit Bio Sheet */}
      <BottomSheet
        open={editOpen}
        onOpenChange={setEditOpen}
        title="Edit profile details"
        description="Updates local demo session only"
        reducedMotion={reducedMotion}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateStudentBio(bioDraft.trim(), availDraft.trim());
            setEditOpen(false);
          }}
          className="flex flex-col gap-3.5"
        >
          <FormField id="edit-bio" label="Short bio">
            <textarea
              id="edit-bio"
              rows={3}
              value={bioDraft}
              onChange={(e) => setBioDraft(e.target.value)}
              className="w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F3F1E7] p-3 text-[16px] text-[#18251E]"
            />
          </FormField>
          <FormField id="edit-avail" label="Collaboration availability">
            <input
              id="edit-avail"
              type="text"
              value={availDraft}
              onChange={(e) => setAvailDraft(e.target.value)}
              className="min-h-[46px] w-full rounded-[14px] border border-[#143A2B]/18 bg-[#F3F1E7] px-3.5 text-[16px] text-[#18251E]"
            />
          </FormField>
          <Button type="submit" variant="primary" fullWidth>
            Save changes
          </Button>
        </form>
      </BottomSheet>

      {/* Share Skill Passport Sheet */}
      <BottomSheet
        open={passportOpen}
        onOpenChange={setPassportOpen}
        title="Skill Passport preview"
        description="Sample public portfolio card"
        reducedMotion={reducedMotion}
      >
        <div className="rounded-[20px] border border-[#143A2B]/16 bg-[#F3F1E7] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[16px] font-bold text-[#143A2B]">
              {student.name}
            </span>
            <StatusBadge tone="demo">Sample Passport</StatusBadge>
          </div>
          <p className="mt-1 text-[12.5px] text-[#43564A]">{student.college}</p>
          <p className="mt-2 text-[13px] text-[#18251E]">{student.goal}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {student.skills.map((s) => (
              <span
                key={s}
                className="rounded-full bg-[#E3EBDD] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#143A2B]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <Button
          variant="primary"
          fullWidth
          className="mt-4"
          onClick={() => {
            setPassportOpen(false);
            showToast('Sample Skill Passport link copied locally', 'success');
          }}
        >
          <Copy className="h-4 w-4" aria-hidden="true" />
          Copy sample passport link
        </Button>
      </BottomSheet>
    </div>
  );
};
