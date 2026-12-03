import React, { useEffect, useRef, useState } from 'react';
import { harpEngine } from '../utils/harpAudio';

interface BubbleSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  swayPx: number;
  opacity: number;
  hueTint: string;
  rimTint: string;
  iridescentTint: string;
}

// Big, medium, and statement soap bubbles floating upward in multiple sizes
const FLOATING_BUBBLES: BubbleSpec[] = [
  {
    id: 1,
    leftPct: 3,
    sizePx: 148,
    durationSec: 44,
    delaySec: -8,
    swayPx: 20,
    opacity: 0.38,
    hueTint: 'rgba(255, 248, 236, 0.18)',
    rimTint: 'rgba(232, 206, 174, 0.5)',
    iridescentTint: 'rgba(246, 210, 224, 0.26)',
  },
  {
    id: 2,
    leftPct: 14,
    sizePx: 268,
    durationSec: 64,
    delaySec: -22,
    swayPx: -26,
    opacity: 0.32,
    hueTint: 'rgba(248, 234, 240, 0.15)',
    rimTint: 'rgba(228, 198, 212, 0.48)',
    iridescentTint: 'rgba(196, 228, 246, 0.28)',
  },
  {
    id: 3,
    leftPct: 28,
    sizePx: 96,
    durationSec: 36,
    delaySec: -14,
    swayPx: 16,
    opacity: 0.42,
    hueTint: 'rgba(234, 246, 255, 0.18)',
    rimTint: 'rgba(196, 222, 238, 0.5)',
    iridescentTint: 'rgba(248, 222, 198, 0.26)',
  },
  {
    id: 4,
    leftPct: 40,
    sizePx: 214,
    durationSec: 56,
    delaySec: -38,
    swayPx: 24,
    opacity: 0.35,
    hueTint: 'rgba(254, 244, 230, 0.16)',
    rimTint: 'rgba(226, 204, 168, 0.46)',
    iridescentTint: 'rgba(228, 210, 248, 0.28)',
  },
  {
    id: 5,
    leftPct: 55,
    sizePx: 304,
    durationSec: 72,
    delaySec: -19,
    swayPx: -28,
    opacity: 0.3,
    hueTint: 'rgba(246, 236, 248, 0.16)',
    rimTint: 'rgba(216, 198, 232, 0.48)',
    iridescentTint: 'rgba(210, 242, 236, 0.26)',
  },
  {
    id: 6,
    leftPct: 68,
    sizePx: 176,
    durationSec: 50,
    delaySec: -31,
    swayPx: 22,
    opacity: 0.37,
    hueTint: 'rgba(255, 246, 232, 0.16)',
    rimTint: 'rgba(230, 206, 168, 0.48)',
    iridescentTint: 'rgba(246, 212, 228, 0.26)',
  },
  {
    id: 7,
    leftPct: 79,
    sizePx: 118,
    durationSec: 40,
    delaySec: -5,
    swayPx: -18,
    opacity: 0.4,
    hueTint: 'rgba(236, 246, 250, 0.18)',
    rimTint: 'rgba(198, 224, 236, 0.5)',
    iridescentTint: 'rgba(244, 228, 200, 0.26)',
  },
  {
    id: 8,
    leftPct: 86,
    sizePx: 242,
    durationSec: 62,
    delaySec: -46,
    swayPx: -22,
    opacity: 0.33,
    hueTint: 'rgba(252, 240, 244, 0.16)',
    rimTint: 'rgba(234, 196, 212, 0.48)',
    iridescentTint: 'rgba(202, 234, 248, 0.26)',
  },
  {
    id: 9,
    leftPct: 22,
    sizePx: 132,
    durationSec: 46,
    delaySec: -39,
    swayPx: 19,
    opacity: 0.39,
    hueTint: 'rgba(250, 245, 236, 0.17)',
    rimTint: 'rgba(222, 198, 170, 0.48)',
    iridescentTint: 'rgba(220, 240, 248, 0.26)',
  },
  {
    id: 10,
    leftPct: 48,
    sizePx: 108,
    durationSec: 38,
    delaySec: -25,
    swayPx: -15,
    opacity: 0.41,
    hueTint: 'rgba(245, 238, 252, 0.18)',
    rimTint: 'rgba(214, 194, 230, 0.5)',
    iridescentTint: 'rgba(248, 216, 200, 0.26)',
  },
  {
    id: 11,
    leftPct: 62,
    sizePx: 290,
    durationSec: 69,
    delaySec: -54,
    swayPx: 26,
    opacity: 0.3,
    hueTint: 'rgba(240, 248, 252, 0.15)',
    rimTint: 'rgba(196, 224, 236, 0.46)',
    iridescentTint: 'rgba(244, 214, 232, 0.26)',
  },
];

const POP_SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export const FloatingSoapBubblesOverlay: React.FC = React.memo(() => {
  const [poppedIds, setPoppedIds] = useState<Record<number, boolean>>({});
  const [generations, setGenerations] = useState<Record<number, number>>({});
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 639px)').matches
      : false,
  );
  const bubbleRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const timersRef = useRef<number[]>([]);
  const poppedRef = useRef<Record<number, boolean>>({});

  poppedRef.current = poppedIds;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(max-width: 639px)');
    const onChange = (ev: MediaQueryListEvent) => setIsCompactViewport(ev.matches);
    setIsCompactViewport(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const visibleBubbles = isCompactViewport ? FLOATING_BUBBLES.slice(0, 6) : FLOATING_BUBBLES;

  useEffect(() => {
    const handleBackgroundPointerDown = (e: PointerEvent) => {
      const target = e.target;
      if (
        target instanceof Element &&
        target.closest(
          'button, a, input, select, textarea, label, [role="button"], [role="tab"], [role="radio"], [role="switch"], [role="dialog"], img, .luxury-3d-card',
        )
      ) {
        return;
      }

      const clickX = e.clientX;
      const clickY = e.clientY;

      for (let i = visibleBubbles.length - 1; i >= 0; i--) {
        const bubble = visibleBubbles[i];
        if (poppedRef.current[bubble.id]) continue;
        const el = bubbleRefs.current[bubble.id];
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const radius = rect.width / 2;

        if (Math.hypot(clickX - cx, clickY - cy) <= radius + 14) {
          harpEngine.playBubblePop(bubble.sizePx);
          setPoppedIds((prev) => ({ ...prev, [bubble.id]: true }));

          const timer = window.setTimeout(() => {
            setPoppedIds((prev) => ({ ...prev, [bubble.id]: false }));
            setGenerations((prev) => ({ ...prev, [bubble.id]: (prev[bubble.id] ?? 0) + 1 }));
          }, 850);
          timersRef.current.push(timer);
          break;
        }
      }
    };

    window.addEventListener('pointerdown', handleBackgroundPointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleBackgroundPointerDown);
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, [visibleBubbles]);

  return (
    <div
      aria-hidden="true"
      data-testid="floating-bubbles-layer"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      {visibleBubbles.map((bubble) => {
        const isPopped = Boolean(poppedIds[bubble.id]);
        const gen = generations[bubble.id] ?? 0;
        const shiftedLeft = ((bubble.leftPct + gen * 13) % 84) + 1;

        const customVars = {
          left: `${shiftedLeft}%`,
          width: `${bubble.sizePx}px`,
          height: `${bubble.sizePx}px`,
          animationDuration: `${bubble.durationSec}s`,
          animationDelay: gen > 0 ? '0s' : `${bubble.delaySec}s`,
          ['--bubble-sway' as string]: `${bubble.swayPx}px`,
          ['--bubble-opacity' as string]: bubble.opacity,
        } as React.CSSProperties;

        return (
          <div
            key={`${bubble.id}-${gen}`}
            ref={(el) => {
              bubbleRefs.current[bubble.id] = el;
            }}
            data-bubble-size={bubble.sizePx}
            className="floating-soap-bubble pointer-events-none absolute top-0 rounded-full"
            style={customVars}
          >
            {isPopped ? (
              <span className="relative block w-full h-full pointer-events-none">
                <span
                  className="bubble-pop-ring absolute inset-0 rounded-full border-2 pointer-events-none"
                  style={{
                    borderColor: bubble.rimTint,
                    boxShadow: `0 0 32px ${bubble.rimTint}`,
                  }}
                />
                <span className="bubble-pop-ring absolute inset-4 rounded-full border border-white/75 pointer-events-none" />
                {POP_SPARK_ANGLES.map((deg) => (
                  <span
                    key={deg}
                    className="bubble-pop-mist absolute left-1/2 top-1/2 w-2.5 h-2.5 -ml-1.5 -mt-1.5 rounded-full bg-white/90"
                    style={{ ['--mist-angle' as string]: `${deg}deg` } as React.CSSProperties}
                  />
                ))}
              </span>
            ) : (
              <span
                className="relative block w-full h-full rounded-full"
                style={{
                  background: `radial-gradient(circle at 28% 26%, rgba(255, 255, 255, 0.78) 0%, ${bubble.hueTint} 32%, ${bubble.iridescentTint} 62%, rgba(255, 255, 255, 0.05) 76%, ${bubble.rimTint} 95%, rgba(255, 255, 255, 0.88) 100%)`,
                  boxShadow: `inset 0 0 28px rgba(255, 255, 255, 0.62), inset -10px -12px 28px ${bubble.rimTint}, 0 14px 36px rgba(170, 200, 225, 0.16)`,
                }}
              >
                <span
                  className="absolute rounded-full bg-white/92"
                  style={{
                    top: '14%',
                    left: '17%',
                    width: '32%',
                    height: '15%',
                    transform: 'rotate(-34deg)',
                    filter: 'blur(0.8px)',
                  }}
                />
                <span
                  className="absolute rounded-full bg-white/75"
                  style={{
                    bottom: '17%',
                    right: '19%',
                    width: '11%',
                    height: '11%',
                  }}
                />
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
});

FloatingSoapBubblesOverlay.displayName = 'FloatingSoapBubblesOverlay';
