import React, { useMemo, useState } from 'react';
import {
  Award,
  Bell,
  CheckCircle2,
  ChevronRight,
  Copy,
  ExternalLink,
  LifeBuoy,
  LogOut,
  Pencil,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { MiniSkillPassportCard } from '@/components/MiniSkillPassportCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  BottomSheet,
  Button,
  FormField,
  ProgressBar,
  SectionHeader,
  StatusBadge,
} from '@/components/ui/Primitives';
import { useAppState } from '@/state/AppStateContext';
import type { MiniPassportFaceData } from '@/utils/miniPassportFaces';

/* ---------------------- 26. Profile / Skill Passport -------------------- */
export const ProfileScreen: React.FC = () => {
  const {
    student,
    lessons,
    submission,
    unreadCount,
    navigate,
    updateStudentBio,
    certificates,
    reducedMotion,
    resetAllDemoData,
    signOutDemo,
    showToast,
  } = useAppState();

  const [editOpen, setEditOpen] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [passportFlipped, setPassportFlipped] = useState(false);
  const [detailsConfirmed, setDetailsConfirmed] = useState(false);
  const [bioDraft, setBioDraft] = useState(student.bio);
  const [availDraft, setAvailDraft] = useState(student.availability);

  const initials = student.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const earnedCount = certificates.filter((c) => c.status === 'earned-demo').length;
  const completedLessons = lessons.filter((l) => l.status === 'completed').length;

  const completenessItems = [
    Boolean(student.name.trim()),
    Boolean(student.college.trim()),
    Boolean(student.bio.trim()),
    student.skills.length >= 2,
    student.portfolioLinks.length >= 1,
  ];
  const completenessPct = Math.round(
    (completenessItems.filter(Boolean).length / completenessItems.length) * 100,
  );

  const primaryDomain = student.interests[0]
    ? `${student.interests[0]} · Week 2`
    : 'UI/UX Design · Week 2';

  const completedProjectsText =
    submission.submittedAt
      ? `${completedLessons}/${lessons.length} modules · 1 build submitted`
      : `${completedLessons}/${lessons.length} modules · Active build`;

  const earnedCertificatesText =
    earnedCount > 0
      ? `${earnedCount} Demo Certificate${earnedCount > 1 ? 's' : ''}`
      : 'In progress (Demo)';

  const primaryPortfolio = student.portfolioLinks[0]?.url ?? '';

  const passportFaceData = useMemo<MiniPassportFaceData>(
    () => ({
      name: student.name,
      initials,
      domain: primaryDomain,
      skills: student.skills.slice(0, 3),
      college: student.college,
      completedProjectsText,
      earnedCertificatesText,
      portfolioDestination: primaryPortfolio,
      statusLabel: detailsConfirmed ? 'Confirmed' : 'Sample',
    }),
    [
      student.name,
      initials,
      primaryDomain,
      student.skills,
      student.college,
      completedProjectsText,
      earnedCertificatesText,
      primaryPortfolio,
      detailsConfirmed,
    ],
  );

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        title="Profile"
        subtitle="Skill Passport (Sample)"
        unreadNotifications={unreadCount}
        onOpenNotifications={() => navigate('notifications')}
      />

      <main className="device-screen__content px-4 pt-3">
        {/* 1 & 2. Skill Passport Review Header + Description */}
        <section aria-label="Skill Passport review">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="si-h2 text-[#0B2B1E]">Your Skill Passport</h2>
              <p className="mt-0.5 text-[13px] leading-snug text-[#435247]">
                Compact interactive credential from your local demo profile.
              </p>
            </div>
            <StatusBadge tone={detailsConfirmed ? 'lime' : 'demo'}>
              {detailsConfirmed ? 'Reviewed' : 'Sample'}
            </StatusBadge>
          </div>

          {/* 3. Compact Landscape Lanyard Preview */}
          <div data-guide-target="skill-passport" className="mt-3">
            <MiniSkillPassportCard
              data={passportFaceData}
              reducedMotion={reducedMotion}
              flipped={passportFlipped}
              onFlipChange={setPassportFlipped}
            />
          </div>
        </section>

        {/* 4. Profile Completeness Indicator */}
        <section
          aria-label="Profile completeness"
          className="si-ivory-card mt-3.5 rounded-[20px] px-4 py-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold text-[#0B2B1E]">
              Profile completeness
            </span>
            <span className="font-mono-num text-[12.5px] font-semibold text-[#1D6844]">
              {completenessPct}%
            </span>
          </div>
          <ProgressBar
            value={completenessPct}
            label="Skill Passport profile completeness"
            className="mt-2"
          />
          <p className="mt-1.5 text-[12px] text-[#536258]">
            {earnedCertificatesText} · {completedProjectsText}
          </p>
        </section>

        {/* 5 & 6. Important Profile Details + Edit / Confirm Actions */}
        <section
          data-guide-target="profile-summary"
          aria-label="Important profile details"
          className="si-hero-gloss si-dark-surface mt-3.5 rounded-[24px] p-4 text-[#F5F2E8]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#B9ED49] text-[16px] font-bold text-[#071F16]">
                {initials}
              </div>
              <div className="min-w-0">
                <h3 className="si-h3 truncate text-[#F5F2E8]">{student.name}</h3>
                <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-[#D4E1CD]">
                  {student.college}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPassportOpen(true)}
              aria-label="Share Skill Passport link"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3F1E7]/14 text-[#F3F1E7] hover:bg-[#F3F1E7]/22 cursor-pointer"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-2.5 text-[13px] leading-relaxed text-[#D4E1CD]">
            {student.bio}
          </p>
          <p className="mt-1.5 text-[12px] font-medium text-[#A9BEA1]">
            Availability: {student.availability}
          </p>

          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setBioDraft(student.bio);
                setAvailDraft(student.availability);
                setEditOpen(true);
              }}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit profile
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setDetailsConfirmed(true);
                showToast('Skill Passport details confirmed locally', 'success');
              }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {detailsConfirmed ? 'Confirmed' : 'Confirm details'}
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
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between rounded-[12px] px-2.5 text-left text-[13.5px] font-semibold text-[#143A2B] hover:bg-[#E3EBDD]/70 cursor-pointer"
              >
                <span>
                  {link.label}
                  <span className="sr-only"> (opens in new tab)</span>
                </span>
                <ExternalLink className="h-4 w-4 text-[#2F6545]" aria-hidden="true" />
              </a>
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
                <p className="si-h4 text-[#143A2B]">
                  Certificates & completed builds
                </p>
                <p className="text-[12.5px] text-[#43564A]">
                  {earnedCount} demo credential earned · Week 2 project active
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#55645A]" aria-hidden="true" />
          </button>

          {/* Notifications accessible directly in Profile */}
          <button
            type="button"
            onClick={() => navigate('notifications')}
            className="si-ivory-card si-hover-lift flex items-center justify-between gap-3 rounded-[20px] p-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E2EBDD] text-[#0B2B1E]">
                <Bell className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[15px] font-semibold text-[#0B2B1E]">
                  Notifications
                </p>
                <p className="text-[12.5px] text-[#435247]">
                  {unreadCount > 0 ? `${unreadCount} unread updates` : 'All caught up'}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#536258]" aria-hidden="true" />
          </button>

          {/* Support lives inside Profile */}
          <button
            type="button"
            onClick={() => navigate('support')}
            className="si-ivory-card si-hover-lift flex items-center justify-between gap-3 rounded-[20px] p-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E2EBDD] text-[#0B2B1E]">
                <LifeBuoy className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[15px] font-semibold text-[#0B2B1E]">
                  Help & Support
                </p>
                <p className="text-[12.5px] text-[#435247]">
                  FAQs, safety info, and issue form
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-[#536258]" aria-hidden="true" />
          </button>
        </section>

        {/* Prototype Session Actions (standalone Accessibility menu removed per v6 spec) */}
        <section className="si-mint-panel mt-4 rounded-[22px] p-3.5 pb-4" aria-label="Session controls">
          <div className="grid grid-cols-2 gap-2">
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
            <span className="font-editorial text-[22px] leading-none text-[#0B2B1E]">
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
