import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiX,
  FiSend,
  FiRotateCcw,
  FiExternalLink,
  FiCopy,
  FiCheck,
  FiArrowRight,
  FiVolume2,
  FiVolumeX,
} from "react-icons/fi";
import { QUICK_PROMPTS, getAssistantReply } from "../../data/assistantEngine";
import { useTheme } from "../../context/ThemeContext";

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  text: "Hey, I'm **Edith**. I keep an eye on everything here. Ask me about Swaraj's **.NET skills**, **Senwell role**, or **projects** — saves you the scrolling.",
  suggestions: ["About Swaraj", "Current role", ".NET skills", "Best projects"],
};

// Synthesizes cute, funny robot-assistant hover sounds via Web Audio API (zero audio files)
let sharedAudioCtx = null;
const getAudioContext = () => {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
};

const playTone = (ctx, freqStart, freqEnd, startOffset, duration, type = "sine", peak = 0.08) => {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
};

const playEdithSound = (variant = "hover") => {
  try {
    const ctx = getAudioContext();
    if (!ctx || ctx.state !== "running") return;

    if (variant === "pop") {
      playTone(ctx, 420, 780, 0, 0.1, "sine", 0.08);
      return;
    }

    if (variant === "angry") {
      // Dramatic cartoon-robot scream ("AAAHHH!")
      const now = ctx.currentTime;

      // Primary screaming oscillator with fast pitch warble + drop
      const osc = ctx.createOscillator();
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      const mainGain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.34);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.52);

      // Vibrato wobble for shriek feel
      vib.type = "sine";
      vib.frequency.setValueAtTime(28, now);
      vibGain.gain.setValueAtTime(55, now);
      vib.connect(vibGain);
      vibGain.connect(osc.frequency);

      // Bandpass filter so it sounds expressive & not harsh
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1100, now);
      filter.Q.setValueAtTime(2.2, now);

      mainGain.gain.setValueAtTime(0.0001, now);
      mainGain.gain.linearRampToValueAtTime(0.11, now + 0.04);
      mainGain.gain.setValueAtTime(0.095, now + 0.28);
      mainGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

      osc.connect(filter);
      filter.connect(mainGain);
      mainGain.connect(ctx.destination);

      osc.start(now);
      vib.start(now);
      osc.stop(now + 0.57);
      vib.stop(now + 0.57);
      return;
    }

    if (variant === "cute") {
      playTone(ctx, 680, 1080, 0, 0.09, "sine", 0.07);
      playTone(ctx, 900, 1240, 0.09, 0.1, "sine", 0.06);
      return;
    }

    const sounds = [
      // Cheeky chirp ("bweep!")
      () => {
        playTone(ctx, 520, 920, 0, 0.11, "sine", 0.075);
        playTone(ctx, 760, 620, 0.11, 0.09, "triangle", 0.05);
      },
      // Playful boop-boop
      () => {
        playTone(ctx, 440, 620, 0, 0.08, "sine", 0.07);
        playTone(ctx, 660, 880, 0.09, 0.09, "sine", 0.07);
      },
      // Mischievous tiny giggle trill
      () => {
        playTone(ctx, 680, 820, 0, 0.06, "triangle", 0.055);
        playTone(ctx, 760, 920, 0.07, 0.06, "triangle", 0.055);
        playTone(ctx, 840, 1080, 0.14, 0.08, "sine", 0.06);
      },
      // Curious "hmm?" slide
      () => {
        playTone(ctx, 360, 740, 0, 0.16, "sine", 0.07);
      },
    ];

    const pick = sounds[Math.floor(Math.random() * sounds.length)];
    pick();
  } catch {
    // silently ignore audio errors or autoplay blocks
  }
};

const RUDE_WORDS = [
  "stupid",
  "dumb",
  "idiot",
  "hate",
  "ugly",
  "shut up",
  "useless",
  "worst",
  "bad bot",
  "suck",
  "noob",
  "boring",
];

const CUTE_WORDS = [
  "cute",
  "love",
  "thanks",
  "thank you",
  "awesome",
  "nice",
  "cool",
  "great",
  "good",
  "sweet",
  "smart",
  "pretty",
  "hi",
  "hello",
  "hey",
];

const MOOD_THEMES = {
  dark: {
    idle: {
      bg: "radial-gradient(circle at 34% 26%, #93c5fd 0%, #6366f1 42%, #4338ca 80%, #3730a3 100%)",
      bounce:
        "radial-gradient(ellipse 82% 40% at 50% 95%, rgba(224, 231, 255, 0.85) 0%, rgba(129, 140, 248, 0.42) 48%, transparent 74%)",
      halo: "radial-gradient(circle, rgba(129, 140, 248, 0.65) 0%, rgba(99, 102, 241, 0.28) 55%, transparent 75%)",
      shadow:
        "inset 0 -9px 18px rgba(224, 231, 255, 0.72), inset 0 3px 10px rgba(255, 255, 255, 0.36), inset 0 0 0 1px rgba(199, 210, 254, 0.55)",
    },
    cute: {
      bg: "radial-gradient(circle at 34% 26%, #c4b5fd 0%, #818cf8 42%, #ec4899 95%)",
      bounce:
        "radial-gradient(ellipse 82% 42% at 50% 95%, rgba(252, 231, 243, 0.88) 0%, rgba(244, 114, 182, 0.42) 48%, transparent 74%)",
      halo: "radial-gradient(circle, rgba(244, 114, 182, 0.62) 0%, rgba(167, 139, 250, 0.3) 55%, transparent 75%)",
      shadow:
        "inset 0 -9px 18px rgba(252, 231, 243, 0.72), inset 0 3px 10px rgba(255, 255, 255, 0.42), inset 0 0 0 1px rgba(245, 208, 254, 0.6)",
    },
    angry: {
      bg: "radial-gradient(circle at 34% 26%, #fda4af 0%, #f43f5e 42%, #dc2626 85%)",
      bounce:
        "radial-gradient(ellipse 80% 38% at 50% 95%, rgba(254, 226, 226, 0.8) 0%, rgba(248, 113, 113, 0.4) 45%, transparent 74%)",
      halo: "radial-gradient(circle, rgba(244, 63, 94, 0.62) 0%, rgba(220, 38, 38, 0.3) 55%, transparent 75%)",
      shadow:
        "inset 0 -9px 18px rgba(254, 226, 226, 0.65), inset 0 3px 10px rgba(255, 255, 255, 0.32), inset 0 0 0 1px rgba(254, 202, 202, 0.6)",
    },
  },
  light: {
    idle: {
      bg: "radial-gradient(circle at 34% 26%, #a5b4fc 0%, #60a5fa 44%, #3b82f6 82%, #2563eb 100%)",
      bounce:
        "radial-gradient(ellipse 82% 40% at 50% 95%, rgba(239, 246, 255, 0.94) 0%, rgba(165, 180, 252, 0.45) 48%, transparent 74%)",
      halo: "radial-gradient(circle, rgba(96, 165, 250, 0.45) 0%, rgba(129, 140, 248, 0.2) 55%, transparent 75%)",
      shadow:
        "inset 0 -8px 16px rgba(239, 246, 255, 0.8), inset 0 3px 10px rgba(255, 255, 255, 0.5), 0 12px 26px -8px rgba(59, 130, 246, 0.42)",
    },
    cute: {
      bg: "radial-gradient(circle at 34% 26%, #ddd6fe 0%, #a5b4fc 42%, #f472b6 95%)",
      bounce:
        "radial-gradient(ellipse 82% 42% at 50% 95%, rgba(253, 242, 248, 0.92) 0%, rgba(249, 168, 212, 0.45) 48%, transparent 74%)",
      halo: "radial-gradient(circle, rgba(244, 114, 182, 0.42) 0%, rgba(165, 180, 252, 0.24) 55%, transparent 75%)",
      shadow:
        "inset 0 -8px 16px rgba(253, 242, 248, 0.78), inset 0 3px 10px rgba(255, 255, 255, 0.5), 0 12px 26px -8px rgba(236, 72, 153, 0.36)",
    },
    angry: {
      bg: "radial-gradient(circle at 34% 26%, #fecdd3 0%, #fb7185 44%, #ef4444 90%)",
      bounce:
        "radial-gradient(ellipse 80% 38% at 50% 95%, rgba(255, 241, 242, 0.88) 0%, rgba(253, 164, 175, 0.4) 45%, transparent 74%)",
      halo: "radial-gradient(circle, rgba(244, 63, 94, 0.42) 0%, rgba(251, 113, 133, 0.22) 55%, transparent 75%)",
      shadow:
        "inset 0 -8px 16px rgba(255, 241, 242, 0.72), inset 0 3px 10px rgba(255, 255, 255, 0.4), 0 12px 26px -8px rgba(239, 68, 68, 0.38)",
    },
  },
};

// Live animated Edith sphere with cursor-tracking blinking eyes & mood reactions
const EdithAvatar = ({
  size = "lg",
  isOpen = false,
  trackCursor = false,
  mood = "idle",
  appTheme = "dark",
}) => {
  const containerRef = useRef(null);
  const eyesRef = useRef(null);
  const paletteSet = MOOD_THEMES[appTheme] || MOOD_THEMES.dark;
  const theme = paletteSet[mood] || paletteSet.idle;

  useEffect(() => {
    if (!trackCursor || isOpen) {
      if (eyesRef.current) {
        eyesRef.current.style.transform = "translate3d(-2px, 0px, 0)";
      }
      return;
    }

    let rafId = null;
    let targetX = -2;
    let targetY = 0;

    const applyPosition = () => {
      if (eyesRef.current) {
        eyesRef.current.style.transform = `translate3d(${targetX.toFixed(
          1
        )}px, ${targetY.toFixed(1)}px, 0)`;
      }
      rafId = null;
    };

    const handlePointerMove = (e) => {
      const node = containerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(Math.hypot(dx, dy) / 140, 1);
      const maxX = 6;
      const maxY = 5;
      targetX = Math.cos(angle) * dist * maxX;
      targetY = Math.sin(angle) * dist * maxY;

      if (rafId === null) {
        rafId = requestAnimationFrame(applyPosition);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [trackCursor, isOpen]);

  const isSmall = size === "sm";
  const isAngry = mood === "angry";
  const isCute = mood === "cute";

  const leftEyeClass = isAngry
    ? "rotate-[28deg] scale-y-[0.72]"
    : isCute
    ? "rotate-0 scale-y-[0.5] rounded-t-full"
    : "rotate-[7deg] group-hover:scale-y-75 group-hover:rotate-[14deg]";

  const rightEyeClass = isAngry
    ? "-rotate-[28deg] scale-y-[0.72]"
    : isCute
    ? "rotate-0 scale-y-[0.5] rounded-t-full"
    : "-rotate-[7deg] group-hover:scale-y-[0.22] group-hover:-rotate-[12deg]";

  return (
    <span
      ref={containerRef}
      className={`relative block rounded-full overflow-hidden transition-all duration-300 ${
        isSmall ? "w-8 h-8" : "w-full h-full"
      }`}
      style={{
        background: theme.bg,
        boxShadow: isSmall
          ? "inset 0 -3px 7px rgba(139, 92, 246, 0.5), inset 0 2px 5px rgba(255, 255, 255, 0.16)"
          : theme.shadow,
      }}
    >
      {/* Subtle mood-reactive bottom bounce */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full transition-opacity duration-300"
        style={{ background: theme.bounce }}
      />

      {/* Soft top-left sheen */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 22% 18%, rgba(255, 255, 255, 0.18) 0%, transparent 42%)",
        }}
      />

      {/* Live Eyes (slightly smaller & expressive) */}
      {!isOpen ? (
        <span
          ref={eyesRef}
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center transition-transform duration-150 ease-out will-change-transform"
          style={{ transform: "translate3d(-2px, 0px, 0)" }}
        >
          <span
            className={`flex items-center ${isSmall ? "gap-[3.5px]" : "gap-[6.5px]"}`}
          >
            <span
              className={`block bg-white rounded-full shadow-[0_0_8px_rgba(224,231,255,0.9)] transition-all duration-200 ${leftEyeClass} ${
                isSmall ? "w-[2.5px] h-[5.5px]" : "w-[4.5px] h-[9.5px]"
              }`}
              style={{
                animation:
                  isAngry || isCute
                    ? "none"
                    : "edithBlink 4.6s ease-in-out infinite",
              }}
            />
            <span
              className={`block bg-white rounded-full shadow-[0_0_8px_rgba(224,231,255,0.9)] transition-all duration-200 ${rightEyeClass} ${
                isSmall ? "w-[2.5px] h-[5.5px]" : "w-[4.5px] h-[9.5px]"
              }`}
              style={{
                animation:
                  isAngry || isCute
                    ? "none"
                    : "edithWink 5.2s ease-in-out infinite",
              }}
            />
          </span>
        </span>
      ) : (
        <span className="relative z-10 w-full h-full flex items-center justify-center bg-blue-950/35 dark:bg-slate-950/50 backdrop-blur-[2px] text-white">
          <FiX size={21} aria-hidden="true" />
        </span>
      )}
    </span>
  );
};

// Safely renders **bold** and bullet lines as React elements (no raw HTML injection)
const FormattedText = ({ text }) => {
  const lines = text.split("\n");

  const renderInline = (line, keyPrefix) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong
            key={`${keyPrefix}-${idx}`}
            className="font-semibold text-slate-900 dark:text-slate-50"
          >
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={`${keyPrefix}-${idx}`}>{part}</span>;
    });

  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        return <p key={i}>{renderInline(line, i)}</p>;
      })}
    </div>
  );
};

const PortfolioAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedValue, setCopiedValue] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return localStorage.getItem("edith-sound") !== "off";
    } catch {
      return true;
    }
  });
  const [mood, setMood] = useState("idle"); // "idle" | "cute" | "angry"

  const navigate = useNavigate();
  const location = useLocation();
  const { theme: appTheme } = useTheme();
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimerRef = useRef(null);
  const moodTimerRef = useRef(null);
  const hoverCountRef = useRef([]);
  const lastSoundRef = useRef(0);

  const setTemporaryMood = (nextMood, duration = 3000) => {
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    setMood(nextMood);
    moodTimerRef.current = setTimeout(() => setMood("idle"), duration);
  };

  const triggerHoverSound = () => {
    const now = Date.now();
    // Track rapid hovers within 3 seconds — teasing Edith makes her angry!
    hoverCountRef.current = hoverCountRef.current.filter((t) => now - t < 3000);
    hoverCountRef.current.push(now);

    if (hoverCountRef.current.length >= 3 && !isOpen) {
      hoverCountRef.current = [];
      setTemporaryMood("angry", 3200);
      if (soundEnabled) {
        lastSoundRef.current = now;
        playEdithSound("angry");
      }
      return;
    }

    if (!isOpen && mood !== "angry") {
      setTemporaryMood("cute", 1500);
    }

    if (!soundEnabled || isOpen) return;
    if (now - lastSoundRef.current < 700) return;
    lastSoundRef.current = now;
    playEdithSound("hover");
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("edith-sound", next ? "on" : "off");
      } catch {
        // ignore storage errors
      }
      if (next) {
        getAudioContext();
        playEdithSound("pop");
      }
      return next;
    });
  };

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  // Only auto-focus on desktop fine-pointer devices so the mobile keyboard stays closed on open
  useEffect(() => {
    if (!isOpen) return;
    const isDesktop = window.matchMedia(
      "(min-width: 768px) and (pointer: fine)"
    ).matches;
    if (isDesktop) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    };
  }, []);

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const lower = trimmed.toLowerCase();
    const isRude = RUDE_WORDS.some((w) => lower.includes(w));
    const isCute = CUTE_WORDS.some((w) => lower.includes(w));

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    if (isRude) {
      setTemporaryMood("angry", 4000);
      if (soundEnabled) playEdithSound("angry");
    } else if (isCute) {
      setTemporaryMood("cute", 3500);
      if (soundEnabled) playEdithSound("cute");
    }

    typingTimerRef.current = setTimeout(() => {
      const reply = isRude
        ? {
            text: "Hey! Watch it — I'm literally in charge of showing you around here. Ask nicely about Swaraj's **.NET skills**, **experience**, or **projects**.",
            suggestions: ["Current role", ".NET skills", "Best projects"],
          }
        : getAssistantReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: "assistant",
          ...reply,
        },
      ]);
      setIsTyping(false);
    }, 360);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    setIsTyping(false);
    setMessages([INITIAL_MESSAGE]);
  };

  const handleAction = async (action) => {
    if (action.type === "scroll") {
      setIsOpen(false);
      if (location.pathname !== "/") {
        navigate("/", { state: { scrollTo: action.target } });
      } else {
        const el = document.getElementById(action.target);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    if (action.type === "route") {
      setIsOpen(false);
      navigate(action.target);
      return;
    }

    if (action.type === "copy") {
      try {
        await navigator.clipboard.writeText(action.value);
        setCopiedValue(action.value);
        setTimeout(() => setCopiedValue(""), 2000);
      } catch {
        // clipboard fallback ignored silently
      }
      return;
    }

    if (action.type === "external") {
      window.open(action.url, "_blank", "noopener,noreferrer");
    }
  };

  const latestSuggestions =
    messages[messages.length - 1]?.role === "assistant"
      ? messages[messages.length - 1].suggestions || []
      : [];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      {/* Mobile backdrop so tapping outside closes Edith */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="sm:hidden fixed inset-0 bg-slate-900/30 dark:bg-slate-950/55 backdrop-blur-[2px] -z-10"
        />
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Edith portfolio assistant"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[375px] h-[min(72vh,520px)] flex flex-col rounded-2xl bg-white/95 dark:bg-[#0d1323]/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700/70 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.35)] dark:shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)] overflow-hidden animate-modal-in"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <EdithAvatar size="sm" mood={mood} appTheme={appTheme} />
              <div>
                <p className="text-sm font-semibold leading-tight">
                  Edith
                </p>
                <p className="text-[11px] text-blue-100 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                  <span>Swaraj&apos;s Portfolio Assistant</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? "Mute Edith sounds" : "Unmute Edith sounds"}
                title={soundEnabled ? "Mute sounds" : "Unmute sounds"}
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
              >
                {soundEnabled ? <FiVolume2 size={15} /> : <FiVolumeX size={15} />}
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset chat"
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
              >
                <FiRotateCcw size={15} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                title="Close"
                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-3.5 text-xs sm:text-[13px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm"
                      : "bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-bl-sm"
                  }`}
                >
                  {msg.role === "user" ? (
                    <p>{msg.text}</p>
                  ) : (
                    <FormattedText text={msg.text} />
                  )}
                </div>

                {/* Inline Action Buttons */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[92%]">
                    {msg.actions.map((action) => {
                      const isCopied =
                        action.type === "copy" && copiedValue === action.value;
                      return (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => handleAction(action)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/25 hover:bg-blue-500/20 transition-colors"
                        >
                          {action.type === "external" && (
                            <FiExternalLink size={11} aria-hidden="true" />
                          )}
                          {action.type === "copy" &&
                            (isCopied ? (
                              <FiCheck
                                size={11}
                                className="text-emerald-500"
                                aria-hidden="true"
                              />
                            ) : (
                              <FiCopy size={11} aria-hidden="true" />
                            ))}
                          {(action.type === "scroll" ||
                            action.type === "route") && (
                            <FiArrowRight size={11} aria-hidden="true" />
                          )}
                          <span>{isCopied ? "Email Copied!" : action.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          {!isTyping && (
            <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto flex-shrink-0">
              {(latestSuggestions.length > 0
                ? latestSuggestions
                : QUICK_PROMPTS
              ).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="whitespace-nowrap text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-300 transition-colors flex-shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 flex items-center gap-2 flex-shrink-0"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Ask a question about Swaraj
            </label>
            <input
              ref={inputRef}
              id="assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects, role..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-700/70 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send question"
              className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-[0_6px_18px_-4px_rgba(37,99,235,0.6)] disabled:opacity-45 disabled:cursor-not-allowed transition-all"
            >
              <FiSend size={15} />
            </button>
          </form>
        </div>
      )}

      {/* Live Edith Character Orb */}
      <button
        type="button"
        onMouseEnter={triggerHoverSound}
        onClick={() => {
          if (soundEnabled) {
            getAudioContext();
            playEdithSound("pop");
          }
          setIsOpen((prev) => !prev);
        }}
        aria-label={isOpen ? "Close Edith assistant" : "Open Edith assistant"}
        title="Edith"
        aria-expanded={isOpen}
        className="group relative w-[58px] h-[58px] rounded-full transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        style={{
          animation:
            mood === "angry"
              ? "edithShake 0.45s ease-in-out"
              : isOpen
              ? "none"
              : "edithFloat 4.2s ease-in-out infinite",
        }}
      >
        {/* Soft ambient mood-reactive halo */}
        <span
          aria-hidden="true"
          className="absolute -inset-2 rounded-full blur-xl pointer-events-none transition-all duration-300"
          style={{
            background: ((MOOD_THEMES[appTheme] || MOOD_THEMES.dark)[mood] ||
              (MOOD_THEMES[appTheme] || MOOD_THEMES.dark).idle).halo,
            animation: "edithHalo 3.8s ease-in-out infinite",
          }}
        />

        <EdithAvatar
          size="lg"
          isOpen={isOpen}
          trackCursor={true}
          mood={mood}
          appTheme={appTheme}
        />
      </button>
    </div>
  );
};

export default PortfolioAssistant;
