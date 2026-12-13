import React, { useMemo, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import {
  Check,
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
import { siDuration, siEase, siSpring } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import type { ConnectPeer } from '@/types/skillinf';
import { cn } from '@/utils/cn';

/* -------------------- Layered Connect Profile Card Stage ---------------- */
const LayeredConnectStage: React.FC<{
  peers: ConnectPeer[];
  reducedMotion: boolean;
  onPass: (peer: ConnectPeer) => void;
  onConnect: (peer: ConnectPeer) => void;
  onOpenSafety: (peer: ConnectPeer) => void;
}> = ({ peers, reducedMotion, onPass, onConnect, onOpenSafety }) => {
  const activePeer = peers[0];
  const rightPeekPeer = peers.length > 1 ? peers[1] : null;
  const leftPeekPeer = peers.length > 2 ? peers[2] : peers.length > 1 ? peers[1] : null;

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-160, 0, 160], [-5, 0, 5]);
  const connectOpacity = useTransform(x, [25, 95], [0, 1]);
  const passOpacity = useTransform(x, [-95, -25], [1, 0]);

  const stageCards: { key: string; slot: -1 | 0 | 1; peer: ConnectPeer }[] = [];
  if (leftPeekPeer) stageCards.push({ key: `left-${leftPeekPeer.id}`, slot: -1, peer: leftPeekPeer });
  if (rightPeekPeer) stageCards.push({ key: `right-${rightPeekPeer.id}`, slot: 1, peer: rightPeekPeer });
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
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Intern profile discovery card deck. Use left arrow to pass or right arrow to connect."
      className="relative flex h-[346px] w-full items-center justify-center overflow-x-clip focus-visible:outline-2 focus-visible:outline-[#1D6844] rounded-[24px]"
    >
      {stageCards.map(({ key, slot, peer }) => {
        const isActive = slot === 0;
        const targetX = slot === 0 ? undefined : slot < 0 ? '-42%' : '42%';
        const targetRotate = reducedMotion ? 0 : slot * 4.5;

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
                    zIndex: slot === 1 ? 20 : 15,
                    pointerEvents: 'none',
                  }
            }
            drag={isActive && !reducedMotion ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.42}
            dragMomentum={false}
            onDragEnd={
              isActive
                ? (_, info) => {
                    const hitConnect = info.offset.x > 88 || info.velocity.x > 400;
                    const hitPass = info.offset.x < -88 || info.velocity.x < -400;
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
                ? { opacity: 0.7, scale: 0.94, y: 10 }
                : false
            }
            animate={
              isActive
                ? { opacity: 1, scale: 1, y: 0 }
                : {
                    x: targetX,
                    y: 12,
                    scale: 0.9,
                    rotate: targetRotate,
                    opacity: 0.85,
                  }
            }
            transition={reducedMotion ? { duration: 0.01 } : siSpring.tactile}
            aria-label={isActive ? `Intern profile card for ${peer.name}` : undefined}
            className={cn(
              'absolute w-[84%] max-w-[314px] rounded-[24px] p-4 select-none',
              isActive
                ? 'si-elevated-card cursor-grab active:cursor-grabbing'
                : 'border border-[#0B2B1E]/14 bg-[#E2EBDD] shadow-[0_10px_24px_rgba(3,22,14,0.08)]',
            )}
          >
            {/* Swipe visual badges (active card only) */}
            {isActive && !reducedMotion && (
              <>
                <motion.span
                  style={{ opacity: connectOpacity }}
                  className="pointer-events-none absolute top-4 right-4 z-20 rounded-full border border-[#0B2B1E] bg-[#B9ED49] px-3 py-1 text-[12px] font-bold text-[#071F16]"
                >
                  Connect
                </motion.span>
                <motion.span
                  style={{ opacity: passOpacity }}
                  className="pointer-events-none absolute top-4 left-4 z-20 rounded-full border border-[#7F2F23]/30 bg-[#F4E4DF] px-3 py-1 text-[12px] font-bold text-[#7F2F23]"
                >
                  Pass
                </motion.span>
              </>
            )}

            {/* Header with Organic Petal Portrait Frame */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                  <img
                    src={MOTIF_ASSETS.petalFrame}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-85"
                  />
                  <span
                    style={{ backgroundColor: peer.avatarTint }}
                    className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#0B2B1E]/20 text-[14px] font-bold text-[#0B2B1E]"
                    aria-hidden="true"
                  >
                    {peer.initials}
                  </span>
                </div>

                {isActive && (
                  <div className="min-w-0">
                    <h2 className="font-editorial truncate text-[25px] leading-[1.04] text-[#0B2B1E]">
                      {peer.name}
                    </h2>
                    <p className="mt-0.5 truncate text-[12.5px] font-medium text-[#435247]">
                      {peer.track}
                    </p>
                    <p className="truncate text-[11.5px] text-[#536258]">{peer.college}</p>
                  </div>
                )}
              </div>

              {isActive && (
                <button
                  type="button"
                  onClick={() => onOpenSafety(peer)}
                  aria-label={`Safety and report options for ${peer.name}`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5F2E8] text-[#435247] hover:bg-[#E2EBDD] cursor-pointer"
                >
                  <Shield className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {isActive ? (
              <>
                <div className="mt-2.5 rounded-[16px] bg-[#E2EBDD]/75 p-3">
                  <p className="text-[11px] font-semibold text-[#1D6844]">
                    Collaboration goal
                  </p>
                  <p className="mt-0.5 text-[13.5px] font-semibold leading-snug text-[#0B2B1E]">
                    {peer.goal}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-[#435247]">
                    {peer.bio}
                  </p>
                </div>

                <div className="mt-2.5">
                  <p className="text-[11.5px] font-semibold text-[#435247]">Strengths & skills</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {peer.canOffer.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#0B2B1E] px-2.5 py-0.5 text-[11.5px] font-medium text-[#F5F2E8]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-2 text-[12px] text-[#435247] truncate">
                  Learning next: {peer.wantsToLearn.join(' · ')}
                </p>

                <p className="mt-2 border-t border-[#0B2B1E]/8 pt-2 text-[11.5px] text-[#536258]">
                  {peer.availability} · Sample profile
                </p>
              </>
            ) : (
              /* Height-matched rear card preview without occluded text nodes */
              <div className="mt-2.5 h-[222px] rounded-[16px] border border-[#0B2B1E]/6 bg-[#F5F2E8]/45" />
            )}
          </motion.article>
        );
      })}
    </div>
  );
};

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

      <main className="device-screen__content px-4 pt-2.5">
        {/* Discover vs Inbox switch */}
        <div
          className="grid grid-cols-2 gap-1.5 rounded-full border border-[#0B2B1E]/12 bg-[#E2EBDD] p-1"
          role="tablist"
          aria-label="Connect view switch"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'discover'}
            onClick={() => setViewMode('discover')}
            className={`min-h-[42px] rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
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
            className={`min-h-[42px] rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
              viewMode === 'inbox'
                ? 'bg-[#0B2B1E] text-[#B9ED49]'
                : 'text-[#435247] hover:text-[#0B2B1E]'
            }`}
          >
            Connections ({matchedPeers.length})
          </button>
        </div>

        {viewMode === 'discover' ? (
          <div className="mt-2.5 pb-2">
            <div className="mb-1.5 flex items-center justify-between gap-2 px-1 text-[12px] text-[#435247]">
              <span>Swipe card or tap Pass / Connect</span>
              <span className="font-mono-num text-[11px] font-semibold text-[#536258]">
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
                />

                {/* Explicit Accessible Action Bar (Swipe Alternative) */}
                <div className="mt-2.5 flex items-center justify-center gap-3">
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
    <div className="device-screen si-dark-surface si-splash-stage flex flex-col justify-between px-5 py-8 text-[#F5F2E8]">
      <div className="device-safe-top flex justify-end">
        <button
          type="button"
          onClick={() => navigate('connect')}
          aria-label="Close match celebration"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F2E8]/12 text-[#F5F2E8] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0.01 : siDuration.celebration,
          ease: siEase.smoothOut,
        }}
        className="flex flex-col items-center text-center"
      >
        <InfiCharacter
          pose="celebrate"
          size="xl"
          ambient="happy"
          reducedMotion={reducedMotion}
          decorative
        />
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
      </motion.div>

      <div className="device-safe-bottom flex flex-col gap-2.5 pb-2">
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
        subtitle={`${peer.track} · Local demo chat`}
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

      <main className="device-screen__content device-screen__content--no-nav flex-1 px-4 pt-3 pb-4">
        <div className="mb-3 flex items-center justify-center">
          <StatusBadge tone="demo">Mutual connection · Simulated local messages</StatusBadge>
        </div>

        {messages.length === 0 ? (
          <div className="si-mint-panel flex flex-col items-center rounded-[24px] p-5 text-center">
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
