import React, { useEffect, useMemo, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import {
  Check,
  ChevronRight,
  Flag,
  MessageCircle,
  MoreVertical,
  RefreshCw,
  Send,
  Shield,
  ShieldBan,
  UserPlus,
  X,
} from 'lucide-react';
import { InfiCharacter } from '@/components/InfiCharacter';
import { ScreenHeader } from '@/components/ScreenHeader';
import {
  BottomSheet,
  Button,
  EmptyState,
  StatusBadge,
} from '@/components/ui/Primitives';
import { MOTIF_ASSETS } from '@/data/assets';
import { CONNECT_PEERS } from '@/data/mockData';
import { siSpring } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import type { ConnectPeer } from '@/types/skillinf';
import { cn } from '@/utils/cn';
import { prefetchImages } from '@/utils/routeLoaders';
import { INFI_POSE_ASSETS } from '@/data/assets';

/* -------------------- Layered Connect Profile Card Stage ---------------- */
const LayeredConnectStage: React.FC<{
  peers: ConnectPeer[];
  reducedMotion: boolean;
  onPass: (peer: ConnectPeer) => void;
  onConnect: (peer: ConnectPeer) => void;
  onOpenSafety: (peer: ConnectPeer) => void;
  onOpenDetail: (peer: ConnectPeer) => void;
}> = ({ peers, reducedMotion, onPass, onConnect, onOpenSafety, onOpenDetail }) => {
  const activePeer = peers[0];
  const backPool = peers.length > 1 ? peers.slice(1) : [];

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-80, 0, 80], [-5.5, 0, 5.5]);
  const connectOpacity = useTransform(x, [6, 24], [0, 1]);
  const passOpacity = useTransform(x, [-24, -6], [1, 0]);

  // Composited moving green-screen gradients inside the active viewable card
  // Mapped to real dragElastic={0.42} travel (~±33px at 78px drag) for immediate 1:1 visual sweep
  const connectGradientOpacity = useTransform(x, [4, 34], [0, 1]);
  const connectGradientX = useTransform(x, [0, 52], ['34%', '-26%']);
  const connectSheenX = useTransform(x, [0, 52], ['46%', '-42%']);

  const passGradientOpacity = useTransform(x, [-34, -4], [1, 0]);
  const passGradientX = useTransform(x, [-52, 0], ['26%', '-34%']);
  const passSheenX = useTransform(x, [-52, 0], ['42%', '-46%']);

  useEffect(() => {
    x.set(0);
  }, [activePeer?.id, x]);

  const stageCards: { key: string; slot: -2 | -1 | 0 | 1 | 2; peer: ConnectPeer }[] = [];
  if (backPool.length > 0) {
    const p1 = backPool[0];
    const p2 = backPool[1 % backPool.length];
    const p3 = backPool[2 % backPool.length];
    const p4 = backPool[3 % backPool.length];
    stageCards.push({ key: `far-left-${p4.id}`, slot: -2, peer: p4 });
    stageCards.push({ key: `far-right-${p3.id}`, slot: 2, peer: p3 });
    stageCards.push({ key: `near-left-${p2.id}`, slot: -1, peer: p2 });
    stageCards.push({ key: `near-right-${p1.id}`, slot: 1, peer: p1 });
  }
  if (activePeer) stageCards.push({ key: `active-${activePeer.id}`, slot: 0, peer: activePeer });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!activePeer) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPass(activePeer);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onConnect(activePeer);
    }
  };

  return (
    <div
      data-guide-target="peer-card"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Intern profile discovery card deck. Use left arrow to pass or right arrow to connect."
      className="relative flex h-[380px] w-full items-center justify-center overflow-x-clip rounded-[24px] focus-visible:outline-2 focus-visible:outline-[#1D6844]"
    >
      {stageCards.map(({ key, slot, peer }) => {
        const isActive = slot === 0;
        const absSlot = Math.abs(slot);
        const targetX =
          slot === 0
            ? 0
            : absSlot === 1
              ? `${slot * 12}%`
              : `${Math.sign(slot) * 21.5}%`;
        const targetY = slot === 0 ? 0 : absSlot === 1 ? 9 : 17;
        const targetScale = slot === 0 ? 1 : absSlot === 1 ? 0.92 : 0.84;
        const targetRotate = reducedMotion ? 0 : slot * 3.8;
        const cleanCollege = peer.college.replace(/\s*·\s*Sample Profile/i, '');

        return (
          <motion.article
            key={key}
            aria-hidden={!isActive}
            style={
              isActive
                ? {
                    x: reducedMotion ? 0 : x,
                    rotate: reducedMotion ? 0 : rotate,
                    touchAction: 'pan-y',
                    zIndex: 30,
                  }
                : {
                    zIndex: slot === 1 ? 22 : slot === -1 ? 20 : slot === 2 ? 14 : 12,
                    pointerEvents: 'none',
                  }
            }
            drag={isActive && !reducedMotion ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.62}
            dragMomentum={false}
            onDragEnd={
              isActive
                ? (_, info) => {
                    const hitConnect = info.offset.x > 64 || info.velocity.x > 260;
                    const hitPass = info.offset.x < -64 || info.velocity.x < -260;
                    if (hitConnect) {
                      onConnect(peer);
                    } else if (hitPass) {
                      onPass(peer);
                    } else {
                      animate(x, 0, { ...siSpring.dragSettle, velocity: info.velocity.x });
                    }
                  }
                : undefined
            }
            initial={
              isActive && !reducedMotion
                ? { scale: 0.96, y: 6, opacity: 1 }
                : false
            }
            animate={
              isActive
                ? { opacity: 1, scale: 1, y: 0 }
                : {
                    x: targetX,
                    y: targetY,
                    scale: targetScale,
                    rotate: targetRotate,
                    opacity: absSlot === 1 ? 0.96 : 0.88,
                  }
            }
            transition={reducedMotion ? { duration: 0.01 } : siSpring.tactile}
            aria-label={isActive ? `Intern profile card for ${peer.name}` : undefined}
            className={cn(
              'absolute flex flex-col justify-between overflow-hidden rounded-[22px] select-none',
              isActive
                ? 'si-elevated-card h-[368px] w-[82%] max-w-[298px] p-3.5 cursor-grab active:cursor-grabbing'
                : 'h-[346px] w-[78%] max-w-[286px] border border-[#0B2B1E]/15 p-3.5 shadow-[0_10px_24px_rgba(3,22,14,0.08)]',
              !isActive &&
                (slot === -2
                  ? 'bg-[#CFE0C7]'
                  : slot === 2
                    ? 'bg-[#D6E5CF]'
                    : slot < 0
                      ? 'bg-[#DDE8D7]'
                      : 'bg-[#E7F0E3]'),
            )}
          >
            {/* Directional moving green-screen gradients & swipe badges (active viewable card only) */}
            {isActive && !reducedMotion && (
              <>
                <motion.div
                  aria-hidden="true"
                  data-swipe-wash="right"
                  style={{ opacity: connectGradientOpacity }}
                  className="pointer-events-none absolute inset-0 z-[5] overflow-hidden rounded-[22px] border-2 border-[#7EC332]"
                >
                  <motion.div
                    style={{
                      x: connectGradientX,
                      background:
                        'linear-gradient(115deg, rgba(185, 237, 73, 0.72) 0%, rgba(29, 104, 68, 0.56) 46%, rgba(154, 224, 88, 0.48) 78%, rgba(29, 104, 68, 0.16) 100%)',
                    }}
                    className="absolute inset-y-0 -left-[38%] w-[176%]"
                  />
                  <motion.div
                    style={{
                      x: connectSheenX,
                      background:
                        'linear-gradient(104deg, transparent 22%, rgba(221, 246, 156, 0.55) 50%, transparent 78%)',
                    }}
                    className="absolute inset-y-0 -left-[28%] w-[156%]"
                  />
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  data-swipe-wash="left"
                  style={{ opacity: passGradientOpacity }}
                  className="pointer-events-none absolute inset-0 z-[5] overflow-hidden rounded-[22px] border-2 border-[#1D6844]"
                >
                  <motion.div
                    style={{
                      x: passGradientX,
                      background:
                        'linear-gradient(245deg, rgba(23, 72, 50, 0.64) 0%, rgba(29, 104, 68, 0.52) 48%, rgba(110, 174, 118, 0.42) 78%, rgba(23, 72, 50, 0.14) 100%)',
                    }}
                    className="absolute inset-y-0 -left-[38%] w-[176%]"
                  />
                  <motion.div
                    style={{
                      x: passSheenX,
                      background:
                        'linear-gradient(256deg, transparent 22%, rgba(169, 214, 164, 0.48) 50%, transparent 78%)',
                    }}
                    className="absolute inset-y-0 -left-[28%] w-[156%]"
                  />
                </motion.div>

                <motion.span
                  style={{ opacity: connectOpacity }}
                  className="pointer-events-none absolute top-3.5 right-3.5 z-20 rounded-full border border-[#0B2B1E] bg-[#B9ED49] px-3 py-1 text-[12px] font-semibold text-[#071F16] shadow-sm"
                >
                  Connect
                </motion.span>
                <motion.span
                  style={{ opacity: passOpacity }}
                  className="pointer-events-none absolute top-3.5 right-3.5 z-20 rounded-full border border-[#B9ED49]/40 bg-[#174832] px-3 py-1 text-[12px] font-semibold text-[#F5F2E8] shadow-sm"
                >
                  Pass
                </motion.span>
              </>
            )}

            {isActive ? (
              <div className="relative z-10 flex h-full flex-col justify-between">
                {/* Profile Header */}
                <div className="flex items-start justify-between gap-1.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                      <img
                        src={MOTIF_ASSETS.petalFrame}
                        alt=""
                        aria-hidden="true"
                        width={44}
                        height={44}
                        className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-85"
                      />
                      <span
                        style={{ backgroundColor: peer.avatarTint }}
                        className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#0B2B1E]/20 text-[12px] font-semibold text-[#0B2B1E]"
                        aria-hidden="true"
                      >
                        {peer.initials}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h2 className="si-h2 text-[#0B2B1E] truncate">
                        {peer.name}
                      </h2>
                      <p className="si-caption text-[#1D6844] leading-tight">
                        {peer.domain} · {peer.track.split('·')[1]?.trim() ?? 'Active'}
                      </p>
                      <p className="si-caption font-normal text-[#536258] leading-tight">
                        {cleanCollege}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenSafety(peer);
                    }}
                    aria-label={`Safety and report options for ${peer.name}`}
                    className="inline-flex h-10 w-10 -mr-1 -mt-1 shrink-0 items-center justify-center rounded-full bg-[#F5F2E8] text-[#435247] hover:bg-[#E2EBDD] active:scale-[0.95] cursor-pointer"
                  >
                    <Shield className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Highlighted Collaboration Goal + Full Profile */}
                <div
                  data-guide-target={isActive ? 'collaboration-goal' : undefined}
                  className="mt-2 rounded-[14px] bg-[#E2EBDD]/82 p-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="si-caption min-w-0 truncate text-[#1D6844]">
                      Collaboration goal
                    </p>
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenDetail(peer);
                      }}
                      aria-label={`View full profile for ${peer.name}`}
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-0.5 whitespace-nowrap rounded-full px-2 -my-1 text-[12px] font-semibold text-[#1D6844] hover:bg-[#1D6844]/10 active:scale-[0.96] cursor-pointer"
                    >
                      <span>Full profile</span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[13.5px] font-semibold leading-[1.32] text-[#0B2B1E]">
                    {peer.goal}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[12px] leading-[1.36] text-[#435247]">
                    {peer.bio}
                  </p>
                </div>

                {/* Strengths & Skills (max 3 chips) */}
                <div className="mt-2">
                  <p className="si-caption text-[#435247]">Strengths & skills</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {peer.canOffer.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#0B2B1E] px-2.5 py-0.5 text-[12px] font-medium text-[#F5F2E8]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Learning Next wrapped cleanly without dead empty gap */}
                <p className="si-caption mt-2.5 line-clamp-2 border-t border-[#0B2B1E]/10 pt-2 font-normal leading-snug text-[#435247]">
                  Learning next: {peer.wantsToLearn.join(' · ')}
                </p>
              </div>
            ) : (
              /* Exposed Rear Card Silhouette (clearly layered profile stack depth) */
              <div className="flex h-full flex-col justify-between">
                <div
                  className={cn(
                    'flex items-center gap-2',
                    slot > 0 ? 'justify-end' : 'justify-start',
                  )}
                >
                  <span
                    style={{ backgroundColor: peer.avatarTint }}
                    className="h-8 w-8 rounded-full border border-[#0B2B1E]/18 shadow-xs"
                  />
                </div>
                <div className="mt-3 flex-1 rounded-[16px] border border-[#0B2B1E]/8 bg-[#F5F2E8]/55 p-3">
                  <div className="h-2.5 w-20 rounded-full bg-[#0B2B1E]/12" />
                  <div className="mt-2.5 h-2 w-full rounded-full bg-[#0B2B1E]/8" />
                  <div className="mt-1.5 h-2 w-4/5 rounded-full bg-[#0B2B1E]/8" />
                </div>
                <div className="mt-3 flex gap-1.5">
                  <span className="h-5 w-16 rounded-full bg-[#0B2B1E]/14" />
                  <span className="h-5 w-14 rounded-full bg-[#0B2B1E]/10" />
                </div>
              </div>
            )}
          </motion.article>
        );
      })}
    </div>
  );
};

export { LayeredConnectStage as ConnectProfileCard };

/* ------------------------- 20. Connect Discovery ------------------------ */
export const ConnectScreen: React.FC = () => {
  const {
    unreadCount,
    navigate,
    connectIndex,
    matchedPeerIds,
    blockedPeerIds,
    handlePeerDecision,
    resetConnectDeck,
    blockPeer,
    chats,
    showToast,
    reducedMotion,
  } = useAppState();

  const [viewMode, setViewMode] = useState<'discover' | 'inbox'>('discover');
  const [safetyPeer, setSafetyPeer] = useState<ConnectPeer | null>(null);
  const [detailPeer, setDetailPeer] = useState<ConnectPeer | null>(null);

  useEffect(() => {
    prefetchImages([
      INFI_POSE_ASSETS.celebrate,
      INFI_POSE_ASSETS.connect,
      MOTIF_ASSETS.petalFrame,
    ]);
  }, []);

  const visiblePeers = useMemo(
    () => CONNECT_PEERS.filter((p) => !blockedPeerIds.includes(p.id)),
    [blockedPeerIds],
  );
  const remainingPeers = useMemo(
    () => visiblePeers.slice(connectIndex),
    [visiblePeers, connectIndex],
  );
  const currentPeer = remainingPeers[0];

  const matchedPeers = useMemo(
    () =>
      CONNECT_PEERS.filter(
        (p) => matchedPeerIds.includes(p.id) && !blockedPeerIds.includes(p.id),
      ),
    [matchedPeerIds, blockedPeerIds],
  );

  return (
    <div className="device-screen flex flex-col bg-[#F5F2E8]">
      <ScreenHeader
        title="Connect"
        subtitle="Peer collaboration (Sample)"
        unreadNotifications={unreadCount}
        onOpenNotifications={() => navigate('notifications')}
      />

      <main className="device-screen__content flex flex-col px-4 pt-2.5">
        {/* Compact Discover vs Inbox segmented control */}
        <div
          className="mx-auto grid max-w-[304px] grid-cols-2 gap-1 rounded-full border border-[#0B2B1E]/12 bg-[#E2EBDD] p-0.5"
          role="tablist"
          aria-label="Connect view switch"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'discover'}
            onClick={() => setViewMode('discover')}
            className={`min-h-[36px] rounded-full px-3 text-[13px] font-semibold transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
              viewMode === 'discover'
                ? 'bg-[#0B2B1E] text-[#B9ED49]'
                : 'text-[#435247] hover:text-[#0B2B1E]'
            }`}
          >
            Discover peers
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'inbox'}
            onClick={() => setViewMode('inbox')}
            className={`min-h-[36px] rounded-full px-3 text-[13px] font-semibold transition-colors duration-150 active:scale-[0.97] cursor-pointer ${
              viewMode === 'inbox'
                ? 'bg-[#0B2B1E] text-[#B9ED49]'
                : 'text-[#435247] hover:text-[#0B2B1E]'
            }`}
          >
            Connections ({matchedPeers.length})
          </button>
        </div>

        {viewMode === 'discover' ? (
          <div className="my-auto flex flex-col py-1">
            {/* Count indicator only */}
            <div className="mb-1.5 flex justify-end px-1">
              <span className="font-mono-num rounded-full bg-[#E2EBDD] px-2.5 py-0.5 text-[12px] font-semibold text-[#1D6844]">
                {remainingPeers.length} left
              </span>
            </div>

            {currentPeer ? (
              <>
                <LayeredConnectStage
                  peers={remainingPeers}
                  reducedMotion={reducedMotion}
                  onPass={(peer) => handlePeerDecision(peer, 'pass')}
                  onConnect={(peer) => handlePeerDecision(peer, 'connect')}
                  onOpenSafety={(peer) => setSafetyPeer(peer)}
                  onOpenDetail={(peer) => setDetailPeer(peer)}
                />

                {/* Explicit Accessible Action Bar (Swipe Alternative) */}
                <div data-guide-target="connect-actions" className="mt-2.5 flex items-center justify-center gap-3">
                  <Button
                    variant="secondary"
                    onClick={() => handlePeerDecision(currentPeer, 'pass')}
                    aria-label={`Pass on ${currentPeer.name}`}
                    className="flex-1 max-w-[152px]"
                  >
                    <X className="h-4 w-4 text-[#7F2F23]" aria-hidden="true" />
                    Pass
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => handlePeerDecision(currentPeer, 'connect')}
                    aria-label={`Connect with ${currentPeer.name}`}
                    className="flex-1 max-w-[164px]"
                  >
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    Connect
                  </Button>
                </div>
              </>
            ) : (
              <EmptyState
                pose="sleep"
                reducedMotion={reducedMotion}
                title="You reviewed every sample peer"
                body="Refresh the sample deck to revisit profiles or switch to Connections to message mutual teammates."
                actionLabel="Refresh sample deck"
                onAction={resetConnectDeck}
              />
            )}
          </div>
        ) : (
          <div className="mt-3 flex flex-col gap-2.5 pb-2">
            {matchedPeers.length > 0 ? (
              matchedPeers.map((peer) => {
                const thread = chats[peer.id] ?? [];
                const lastMsg = thread[thread.length - 1];
                return (
                  <button
                    key={peer.id}
                    type="button"
                    onClick={() => navigate('chat', peer.id)}
                    className="si-ivory-card si-hover-lift flex items-center gap-3 rounded-[20px] p-3.5 text-left cursor-pointer"
                  >
                    <div
                      style={{ backgroundColor: peer.avatarTint }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#0B2B1E]/14 text-[15px] font-bold text-[#0B2B1E]"
                    >
                      {peer.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-editorial truncate text-[21px] leading-none text-[#0B2B1E]">
                          {peer.name}
                        </p>
                        <span className="text-[11px] font-medium text-[#536258]">
                          {lastMsg?.timestamp ?? 'Connected'}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[12.5px] text-[#435247]">
                        {lastMsg ? lastMsg.text : 'Mutual match — tap to say hello'}
                      </p>
                    </div>
                    <MessageCircle
                      className="h-5 w-5 shrink-0 text-[#1D6844]"
                      aria-hidden="true"
                    />
                  </button>
                );
              })
            ) : (
              <EmptyState
                pose="connect"
                reducedMotion={reducedMotion}
                title="No mutual connections yet"
                body="Choose Connect on peers whose goals align with yours. Conversations open once both sides opt in."
                actionLabel="Discover peers"
                onAction={() => setViewMode('discover')}
              />
            )}
          </div>
        )}
      </main>

      {/* Full Profile Detail Bottom Sheet */}
      <BottomSheet
        open={Boolean(detailPeer)}
        onOpenChange={(open) => !open && setDetailPeer(null)}
        title={detailPeer?.name ?? 'Intern profile'}
        description={
          detailPeer
            ? `${detailPeer.track} · ${detailPeer.college.replace(/\s*·\s*Sample Profile/i, '')}`
            : undefined
        }
        reducedMotion={reducedMotion}
      >
        {detailPeer && (
          <div className="flex flex-col gap-3">
            <div className="rounded-[16px] bg-[#E2EBDD]/75 p-3.5">
              <p className="text-[11px] font-semibold text-[#1D6844]">Collaboration goal</p>
              <p className="mt-1 text-[14px] font-semibold leading-snug text-[#0B2B1E]">
                {detailPeer.goal}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#435247]">
                {detailPeer.bio}
              </p>
            </div>

            <div>
              <p className="text-[12px] font-semibold text-[#435247]">Strengths & skills</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {detailPeer.canOffer.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#0B2B1E] px-2.5 py-1 text-[12px] font-medium text-[#F5F2E8]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[12px] font-semibold text-[#435247]">Learning next</p>
              <p className="mt-1 text-[13px] text-[#1C241E]">
                {detailPeer.wantsToLearn.join(' · ')}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#0B2B1E]/10 pt-2.5 text-[12px] text-[#536258]">
              <span>{detailPeer.availability} · Sample profile</span>
              <button
                type="button"
                onClick={() => {
                  const target = detailPeer;
                  setDetailPeer(null);
                  setSafetyPeer(target);
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#435247] hover:text-[#0B2B1E] cursor-pointer"
              >
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Safety options</span>
              </button>
            </div>

            <div className="mt-1 flex items-center gap-2.5">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  const target = detailPeer;
                  setDetailPeer(null);
                  handlePeerDecision(target, 'pass');
                }}
              >
                <X className="h-4 w-4 text-[#7F2F23]" aria-hidden="true" />
                Pass
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => {
                  const target = detailPeer;
                  setDetailPeer(null);
                  handlePeerDecision(target, 'connect');
                }}
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Connect
              </Button>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Safety, Block & Report Bottom Sheet */}
      <BottomSheet
        open={Boolean(safetyPeer)}
        onOpenChange={(open) => !open && setSafetyPeer(null)}
        title={`Safety for ${safetyPeer?.name ?? 'peer'}`}
        description="Connect is for respectful learning collaboration."
        reducedMotion={reducedMotion}
      >
        {safetyPeer && (
          <div className="flex flex-col gap-2.5">
            <p className="rounded-[14px] bg-[#E2EBDD]/70 p-3 text-[13px] text-[#1C241E]">
              Messages unlock only after mutual opt-in. Blocking removes this sample profile
              from your deck and connections immediately.
            </p>
            <Button
              variant="secondary"
              fullWidth
              onClick={() => {
                showToast(`Demo report logged for ${safetyPeer.name}`, 'info');
                setSafetyPeer(null);
              }}
            >
              <Flag className="h-4 w-4 text-[#6D4C0D]" aria-hidden="true" />
              Report profile (Demo)
            </Button>
            <Button
              variant="danger"
              fullWidth
              onClick={() => {
                blockPeer(safetyPeer.id);
                setSafetyPeer(null);
              }}
            >
              <ShieldBan className="h-4 w-4" aria-hidden="true" />
              Block intern
            </Button>
          </div>
        )}
      </BottomSheet>
    </div>
  );
};

/* ----------------------- 21. Connection Result -------------------------- */
export const ConnectionResultScreen: React.FC<{ peerId?: string }> = ({ peerId }) => {
  const { lastMatchedPeer, navigate, reducedMotion } = useAppState();
  const peer =
    CONNECT_PEERS.find((p) => p.id === peerId) ?? lastMatchedPeer ?? CONNECT_PEERS[0];

  return (
    <div className="device-screen si-dark-surface si-splash-stage flex flex-col justify-between px-5 pt-1 pb-8 text-[#F5F2E8]">
      <div className="device-safe-top flex justify-end">
        <button
          type="button"
          onClick={() => navigate('connect')}
          aria-label="Close match celebration"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F2E8]/12 text-[#F5F2E8] transition-colors duration-150 hover:bg-[#F5F2E8]/20 active:scale-[0.95] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="my-auto flex flex-col items-center text-center"
        data-guide-target="match-profile"
      >
        <motion.div
          initial={reducedMotion ? false : { scale: 0.86 }}
          animate={{ scale: 1 }}
          transition={reducedMotion ? { duration: 0.01 } : siSpring.playful}
          className="relative flex items-center justify-center"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(185,237,73,0.28)_0%,rgba(29,104,68,0.12)_52%,transparent_75%)]"
          />
          <InfiCharacter
            pose="celebrate"
            size="xl"
            ambient="happy"
            reducedMotion={reducedMotion}
            decorative
          />
        </motion.div>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#B9ED49] px-3 py-1 text-[12px] font-bold text-[#071F16]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          Mutual Connection (Demo)
        </span>
        <h1 className="si-display-l mt-4 text-[#F5F2E8]">
          You and {peer.name} are connected.
        </h1>
        <p className="mt-2 max-w-[290px] text-[14.5px] leading-relaxed text-[#DDF69C]/90">
          Say hello and start collaborating: {peer.goal}
        </p>

        <div className="mt-5 flex items-center gap-3 rounded-[20px] border border-[#F5F2E8]/14 bg-[#F5F2E8]/8 px-4 py-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B9ED49] text-[14px] font-bold text-[#071F16]">
            AS
          </div>
          <span className="text-[13px] font-semibold text-[#DDF69C]">↔</span>
          <div
            style={{ backgroundColor: peer.avatarTint }}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[14px] font-bold text-[#0B2B1E]"
          >
            {peer.initials}
          </div>
        </div>
      </div>

      <div data-guide-target="start-chat" className="device-safe-bottom flex flex-col gap-2.5 pb-2">
        <Button
          variant="primary"
          fullWidth
          onClick={() => navigate('chat', peer.id)}
        >
          Open conversation
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => navigate('connect')}
        >
          Keep exploring
        </Button>
      </div>
    </div>
  );
};

/* ------------------------------ 22. Chat -------------------------------- */
export const ChatScreen: React.FC<{ peerId?: string }> = ({ peerId }) => {
  const {
    goBack,
    chats,
    isPeerTyping,
    sendChatMessage,
    blockPeer,
    showToast,
    reducedMotion,
  } = useAppState();

  const peer = CONNECT_PEERS.find((p) => p.id === peerId) ?? CONNECT_PEERS[0];
  const messages = chats[peer.id] ?? [];
  const [draft, setDraft] = useState('');
  const [safetyOpen, setSafetyOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const handleSend = (textToSend?: string) => {
    const final = (textToSend ?? draft).trim();
    if (!final) return;
    sendChatMessage(peer.id, final);
    if (!textToSend) setDraft('');
    window.setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  return (
    <div className="device-screen flex flex-col bg-[#F5F2E8]">
      <ScreenHeader
        showBack
        onBack={goBack}
        title={peer.name}
        subtitle={`${peer.domain} · Local demo chat`}
        rightSlot={
          <button
            type="button"
            onClick={() => setSafetyOpen(true)}
            aria-label="Conversation safety menu"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0B2B1E]/14 bg-[#F9F7F0] text-[#0B2B1E] cursor-pointer"
          >
            <MoreVertical className="h-5 w-5" aria-hidden="true" />
          </button>
        }
      />

      <main data-guide-target="chat-thread" className="device-screen__content device-screen__content--no-nav flex-1 flex flex-col px-4 pt-3 pb-4">
        <div className="mb-3 flex items-center justify-center">
          <StatusBadge tone="demo">Mutual connection · Simulated local messages</StatusBadge>
        </div>

        {messages.length === 0 ? (
          <div className="si-mint-panel my-auto flex flex-col items-center rounded-[24px] p-5 text-center">
            <InfiCharacter
              pose="connect"
              size="md"
              reducedMotion={reducedMotion}
              decorative
            />
            <h2 className="si-editorial-h1 mt-2.5 text-[#0B2B1E]">
              Start a project conversation
            </h2>
            <p className="mt-1 text-[13px] text-[#435247]">
              Pick an icebreaker or write your own hello to {peer.name.split(' ')[0]}.
            </p>
            <div className="mt-3.5 flex w-full flex-col gap-2">
              {peer.icebreakers.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="rounded-[16px] border border-[#0B2B1E]/14 bg-[#F9F7F0] p-3 text-left text-[13px] font-medium text-[#0B2B1E] hover:bg-[#E2EBDD] cursor-pointer"
                >
                  “{prompt}”
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {messages.map((msg) => {
              const isMe = msg.sender === 'me';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-[20px] px-3.5 py-2.5 text-[14px] leading-snug ${
                      isMe
                        ? 'rounded-br-md bg-[#0B2B1E] text-[#F5F2E8]'
                        : 'rounded-bl-md border border-[#0B2B1E]/12 bg-[#F9F7F0] text-[#1C241E]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-1 text-[11px] text-[#536258]">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}
            {isPeerTyping === peer.id && (
              <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#435247]">
                <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>{peer.name.split(' ')[0]} is typing a sample reply…</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </main>

      {/* Sticky Composer */}
      <form
        data-guide-target="chat-composer"
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="device-safe-bottom flex shrink-0 items-center gap-2 border-t border-[#0B2B1E]/10 bg-[#F9F7F0] px-3.5 py-2.5"
      >
        <input
          type="text"
          enterKeyHint="send"
          aria-label={`Message ${peer.name}`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a message..."
          className="min-h-[46px] flex-1 rounded-full border border-[#0B2B1E]/14 bg-[#F5F2E8] px-4 text-[16px] text-[#1C241E] placeholder:text-[#536258]"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!draft.trim()}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B9ED49] text-[#071F16] disabled:opacity-45 cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      <BottomSheet
        open={safetyOpen}
        onOpenChange={setSafetyOpen}
        title="Conversation safety"
        description="Manage your Connect preferences"
        reducedMotion={reducedMotion}
      >
        <div className="flex flex-col gap-2.5">
          <Button
            variant="secondary"
            fullWidth
            onClick={() => {
              showToast(`Report submitted (Demo) for ${peer.name}`, 'info');
              setSafetyOpen(false);
            }}
          >
            <Flag className="h-4 w-4 text-[#6D4C0D]" aria-hidden="true" />
            Report conversation (Demo)
          </Button>
          <Button
            variant="danger"
            fullWidth
            onClick={() => {
              setSafetyOpen(false);
              blockPeer(peer.id);
            }}
          >
            <ShieldBan className="h-4 w-4" aria-hidden="true" />
            Block & close chat
          </Button>
        </div>
      </BottomSheet>
    </div>
  );
};
