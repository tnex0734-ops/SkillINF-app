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
  Sparkles,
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
import { CONNECT_PEERS } from '@/data/mockData';
import { siDuration, siEase, siSpring } from '@/motion/presets';
import { useAppState } from '@/state/AppStateContext';
import type { ConnectPeer } from '@/types/skillinf';

/* ---------------------- Draggable Connect Profile Card ------------------ */
const SwipePeerCard: React.FC<{
  peer: ConnectPeer;
  reducedMotion: boolean;
  onPass: () => void;
  onConnect: () => void;
  onOpenSafety: () => void;
}> = ({ peer, reducedMotion, onPass, onConnect, onOpenSafety }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-160, 0, 160], [-4.5, 0, 4.5]);
  const connectOpacity = useTransform(x, [25, 95], [0, 1]);
  const passOpacity = useTransform(x, [-95, -25], [1, 0]);
  const cardOpacity = useTransform(x, [-240, -140, 0, 140, 240], [0.5, 0.96, 1, 0.96, 0.5]);

  return (
    <motion.article
      key={peer.id}
      style={{
        x: reducedMotion ? 0 : x,
        rotate: reducedMotion ? 0 : rotate,
        opacity: reducedMotion ? 1 : cardOpacity,
        touchAction: 'pan-y',
      }}
      drag={reducedMotion ? false : 'x'}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.42}
      dragMomentum={false}
      onDragEnd={(_, info) => {
        const hitConnect = info.offset.x > 90 || info.velocity.x > 420;
        const hitPass = info.offset.x < -90 || info.velocity.x < -420;
        if (hitConnect) {
          onConnect();
        } else if (hitPass) {
          onPass();
        } else {
          animate(x, 0, { ...siSpring.dragSettle, velocity: info.velocity.x });
        }
      }}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={reducedMotion ? { duration: 0.01 } : siSpring.tactile}
      aria-label={`Intern profile card for ${peer.name}`}
      className="si-elevated-card relative rounded-[24px] p-4 select-none"
    >
      {/* Subtle swipe status indicators */}
      {!reducedMotion && (
        <>
          <motion.span
            style={{ opacity: connectOpacity }}
            className="pointer-events-none absolute top-4 right-4 rounded-full border border-[#143A2B] bg-[#C9EC50] px-3 py-1 text-[12px] font-bold text-[#0B241A]"
          >
            Connect
          </motion.span>
          <motion.span
            style={{ opacity: passOpacity }}
            className="pointer-events-none absolute top-4 left-4 rounded-full border border-[#7F2F23]/30 bg-[#F4E4DF] px-3 py-1 text-[12px] font-bold text-[#7F2F23]"
          >
            Pass
          </motion.span>
        </>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          <div
            style={{ backgroundColor: peer.avatarTint }}
            className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#143A2B]/14 font-display text-[17px] font-bold text-[#143A2B]"
            aria-hidden="true"
          >
            {peer.initials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="font-display truncate text-[18px] font-bold text-[#143A2B]">
                {peer.name}
              </h2>
            </div>
            <p className="truncate text-[12.5px] font-medium text-[#43564A]">
              {peer.track}
            </p>
            <p className="truncate text-[11.5px] text-[#55645A]">{peer.college}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSafety}
          aria-label={`Safety and report options for ${peer.name}`}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3F1E7] text-[#43564A] hover:bg-[#E3EBDD] cursor-pointer"
        >
          <Shield className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Goal */}
      <div className="mt-2.5 rounded-[16px] bg-[#E3EBDD]/75 p-3">
        <p className="text-[11.5px] font-semibold text-[#2F6545]">
          Collaboration goal
        </p>
        <p className="mt-0.5 text-[13.5px] leading-snug font-semibold text-[#143A2B]">
          {peer.goal}
        </p>
        <p className="mt-1 text-[12px] leading-snug text-[#43564A]">{peer.bio}</p>
      </div>

      {/* Skills offered */}
      <div className="mt-2.5">
        <p className="text-[11.5px] font-semibold text-[#43564A]">Can offer</p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {peer.canOffer.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-[#143A2B] px-2.5 py-0.5 text-[11.5px] font-medium text-[#F3F1E7]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Wants to learn */}
      <div className="mt-2.5">
        <p className="text-[11.5px] font-semibold text-[#43564A]">Wants to learn</p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {peer.wantsToLearn.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#143A2B]/14 bg-[#F3F1E7] px-2.5 py-0.5 text-[11.5px] font-medium text-[#18251E]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-2.5 border-t border-[#143A2B]/8 pt-2 text-[11.5px] text-[#55645A]">
        Availability: {peer.availability} · Sample profile
      </p>
    </motion.article>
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
  const currentPeer = visiblePeers[connectIndex];
  const matchedPeers = useMemo(
    () =>
      CONNECT_PEERS.filter(
        (p) => matchedPeerIds.includes(p.id) && !blockedPeerIds.includes(p.id),
      ),
    [matchedPeerIds, blockedPeerIds],
  );

  return (
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
      <ScreenHeader
        title="Connect"
        subtitle="Peer collaboration (Sample)"
        unreadNotifications={unreadCount}
        onOpenNotifications={() => navigate('notifications')}
        onOpenGuide={() => navigate('infi-guide')}
      />

      <main className="device-screen__content px-4 pt-3">
        {/* Discover vs Inbox switch */}
        <div
          className="grid grid-cols-2 gap-1.5 rounded-full border border-[#143A2B]/12 bg-[#E3EBDD] p-1"
          role="tablist"
          aria-label="Connect view switch"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'discover'}
            onClick={() => setViewMode('discover')}
            className={`min-h-[44px] rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
              viewMode === 'discover'
                ? 'bg-[#143A2B] text-[#C9EC50]'
                : 'text-[#43564A] hover:text-[#143A2B]'
            }`}
          >
            Discover peers
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'inbox'}
            onClick={() => setViewMode('inbox')}
            className={`min-h-[44px] rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
              viewMode === 'inbox'
                ? 'bg-[#143A2B] text-[#C9EC50]'
                : 'text-[#43564A] hover:text-[#143A2B]'
            }`}
          >
            Connections ({matchedPeers.length})
          </button>
        </div>

        {viewMode === 'discover' ? (
          <div className="mt-3 pb-2">
            <div className="mb-2.5 flex items-center justify-between gap-2 rounded-[14px] bg-[#E3EBDD]/65 px-3 py-1.5 text-[12px] text-[#43564A]">
              <span>Swipe card or tap Pass / Connect</span>
              <StatusBadge tone="demo">Sample</StatusBadge>
            </div>

            {currentPeer ? (
              <>
                <SwipePeerCard
                  peer={currentPeer}
                  reducedMotion={reducedMotion}
                  onPass={() => handlePeerDecision(currentPeer, 'pass')}
                  onConnect={() => handlePeerDecision(currentPeer, 'connect')}
                  onOpenSafety={() => setSafetyPeer(currentPeer)}
                />

                {/* Explicit Accessible Action Bar (Swipe Alternative) */}
                <div className="mt-3 flex items-center justify-center gap-3">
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
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#143A2B]/14 font-display text-[15px] font-bold text-[#143A2B]"
                    >
                      {peer.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display truncate text-[15.5px] font-bold text-[#143A2B]">
                          {peer.name}
                        </p>
                        <span className="text-[11px] font-medium text-[#55645A]">
                          {lastMsg?.timestamp ?? 'Connected'}
                        </span>
                      </div>
                      <p className="truncate text-[12.5px] text-[#43564A]">
                        {lastMsg ? lastMsg.text : 'Mutual match — tap to say hello'}
                      </p>
                    </div>
                    <MessageCircle
                      className="h-5 w-5 shrink-0 text-[#2F6545]"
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
            <p className="rounded-[14px] bg-[#E3EBDD]/70 p-3 text-[13px] text-[#18251E]">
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
    <div className="device-screen si-dark-surface si-hero-gloss flex flex-col justify-between px-5 py-8 text-[#F3F1E7]">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => navigate('connect')}
          aria-label="Close match celebration"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F3F1E7]/12 text-[#F3F1E7] cursor-pointer"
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
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#C9EC50] px-3 py-1 text-[12px] font-bold text-[#0B241A]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          Mutual Connection (Demo)
        </span>
        <h1 className="font-display mt-4 text-[25px] leading-tight font-bold">
          You and {peer.name} are connected.
        </h1>
        <p className="mt-2 max-w-[290px] text-[14.5px] leading-relaxed text-[#D4E1CD]">
          Say hello and start collaborating: {peer.goal}
        </p>

        <div className="mt-5 flex items-center gap-3 rounded-[20px] border border-[#F3F1E7]/14 bg-[#F3F1E7]/8 px-4 py-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9EC50] font-display text-[14px] font-bold text-[#0B241A]">
            AS
          </div>
          <span className="text-[13px] font-semibold text-[#D8F36F]">↔</span>
          <div
            style={{ backgroundColor: peer.avatarTint }}
            className="flex h-11 w-11 items-center justify-center rounded-xl font-display text-[14px] font-bold text-[#143A2B]"
          >
            {peer.initials}
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col gap-2.5 pb-2">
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
    <div className="device-screen flex flex-col bg-[#F3F1E7]">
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
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#143A2B]/14 bg-[#F8F7F0] text-[#143A2B] cursor-pointer"
          >
            <MoreVertical className="h-5 w-5" aria-hidden="true" />
          </button>
        }
      />

      <main className="device-screen__content device-screen__content--no-nav flex-1 px-4 pt-3 pb-4">
        <div className="mb-3 flex items-center justify-center">
          <span className="rounded-full bg-[#E3EBDD] px-3 py-1 text-[11px] font-medium text-[#43564A]">
            Mutual connection · Simulated local messages
          </span>
        </div>

        {messages.length === 0 ? (
          <div className="si-mint-panel flex flex-col items-center rounded-[24px] p-5 text-center">
            <InfiCharacter
              pose="connect"
              size="md"
              reducedMotion={reducedMotion}
              decorative
            />
            <h2 className="font-display mt-2.5 text-[16.5px] font-bold text-[#143A2B]">
              Start a project conversation
            </h2>
            <p className="mt-1 text-[13px] text-[#43564A]">
              Pick an icebreaker or write your own hello to {peer.name.split(' ')[0]}.
            </p>
            <div className="mt-3.5 flex w-full flex-col gap-2">
              {peer.icebreakers.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="rounded-[16px] border border-[#143A2B]/14 bg-[#F8F7F0] p-3 text-left text-[13px] font-medium text-[#143A2B] hover:bg-[#E3EBDD] cursor-pointer"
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
                        ? 'rounded-br-md bg-[#143A2B] text-[#F3F1E7]'
                        : 'rounded-bl-md border border-[#143A2B]/12 bg-[#F8F7F0] text-[#18251E]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-1 text-[11px] text-[#55645A]">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}
            {isPeerTyping === peer.id && (
              <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#43564A]">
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
        className="device-safe-bottom flex shrink-0 items-center gap-2 border-t border-[#143A2B]/10 bg-[#F8F7F0] px-3.5 py-2.5"
      >
        <input
          type="text"
          enterKeyHint="send"
          aria-label={`Message ${peer.name}`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a message..."
          className="min-h-[46px] flex-1 rounded-full border border-[#143A2B]/14 bg-[#F3F1E7] px-4 text-[16px] text-[#18251E] placeholder:text-[#5E6D63]"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!draft.trim()}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C9EC50] text-[#0B241A] disabled:opacity-45 cursor-pointer"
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

// Re-export Sparkles icon reference guard not needed externally
export { Sparkles };
