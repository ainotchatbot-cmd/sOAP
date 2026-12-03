import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  ShoppingBag,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import { formatThb } from '../data/soaps';
import { MOBILE_RITUAL_KITS, ResolvedMobileRitualKit } from '../data/mobileKitCatalog';
import { useLanguage } from '../data/i18n';
import { ResilientImage } from './ResilientImage';
import { BrandWordmark } from './BrandWordmark';
import { RedesignedLogoMotif } from './RedesignedLogoMotif';
import { MobilePriceDisplayMode, MobilePriceSwitch } from './MobilePriceSwitch';
import type { ZoomableImageTarget } from './ImageZoomModal';

interface MobileKitSwipeOverlayProps {
  isOpen: boolean;
  accentHex: string;
  accentTextHex: string;
  totalBagCount: number;
  priceMode: MobilePriceDisplayMode;
  onChangePriceMode: (next: MobilePriceDisplayMode) => void;
  onCloseEnterFullSite: () => void;
  onOrderKit: (kit: ResolvedMobileRitualKit) => void;
  onOpenBagDrawer: () => void;
  onZoomImage?: (target: ZoomableImageTarget) => void;
}

export const MobileKitSwipeOverlay: React.FC<MobileKitSwipeOverlayProps> = ({
  isOpen,
  accentHex,
  accentTextHex,
  totalBagCount,
  priceMode,
  onChangePriceMode,
  onCloseEnterFullSite,
  onOrderKit,
  onOpenBagDrawer,
  onZoomImage,
}) => {
  const { lang, t, getSoapDisplay } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [orderedKitId, setOrderedKitId] = useState<string | null>(null);
  const [revealedKitId, setRevealedKitId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseEnterFullSite();
      } else if (e.key === 'ArrowRight') {
        scrollToSlide(Math.min(MOBILE_RITUAL_KITS.length - 1, activeIndex + 1));
      } else if (e.key === 'ArrowLeft') {
        scrollToSlide(Math.max(0, activeIndex - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const scrollToSlide = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(MOBILE_RITUAL_KITS.length - 1, idx));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (track) {
      const slideWidth = track.clientWidth || 1;
      track.scrollTo({
        left: clamped * slideWidth,
        behavior: 'smooth',
      });
    }
  }, []);

  const handleTrackScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slideWidth = track.clientWidth || 1;
    const idx = Math.round(track.scrollLeft / slideWidth);
    if (idx !== activeIndex && idx >= 0 && idx < MOBILE_RITUAL_KITS.length) {
      setActiveIndex(idx);
    }
  }, [activeIndex]);

  const handleOrderClick = useCallback(
    (kit: ResolvedMobileRitualKit) => {
      onOrderKit(kit);
      setOrderedKitId(kit.id);
      window.setTimeout(() => {
        setOrderedKitId((curr) => (curr === kit.id ? null : curr));
      }, 1500);
    },
    [onOrderKit],
  );

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="mobile-kit-swipe-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        role="dialog"
        aria-modal="true"
        aria-label={t.mobileKitsTitle}
        data-testid="mobile-kit-swipe-overlay"
        className="fixed inset-0 z-50 flex flex-col bg-[var(--canvas)]/92 backdrop-blur-lg text-[var(--ink)] overflow-hidden"
      >
        {/* Top Frosted Boxed Header: Brand + Smart Left/Right Price Switch + Enter Full Site Close */}
        <header className="shrink-0 px-3 pt-[max(0.65rem,env(safe-area-inset-top))] pb-1.5 border-b border-[var(--border)] bg-[var(--surface-card)]/96 backdrop-blur-md shadow-sm">
          <div className="max-w-md mx-auto space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 min-w-0">
                <RedesignedLogoMotif variant="original-3d" size={26} className="shrink-0" />
                <BrandWordmark
                  className="text-sm sm:text-base font-medium text-[var(--ink)] truncate"
                  accentHex={accentHex}
                />
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {totalBagCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onCloseEnterFullSite();
                      onOpenBagDrawer();
                    }}
                    aria-label={t.mobileKitsCheckoutBtn}
                    className="h-9 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 tabular-figures cursor-pointer"
                    style={{ backgroundColor: accentHex, color: accentTextHex }}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>({totalBagCount})</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onCloseEnterFullSite}
                  data-testid="mobile-kits-close-btn"
                  className="h-9 px-2.5 sm:px-3 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] text-[11px] font-semibold inline-flex items-center gap-1 hover:border-[var(--ink)]/35 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.mobileKitsEnterSiteBtn}</span>
                  <X className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>

            {/* Smart Small-Screen Left/Right Price Representation Switch + 6-Set Counter */}
            <div className="flex items-center justify-between gap-2">
              <div className="px-2 py-0.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 text-[10px] font-semibold text-[var(--ink)] tabular-figures whitespace-nowrap">
                {activeIndex + 1} / {MOBILE_RITUAL_KITS.length}
              </div>

              <MobilePriceSwitch
                compact
                mode={priceMode}
                onChange={onChangePriceMode}
                accentHex={accentHex}
                accentTextHex={accentTextHex}
              />
            </div>
          </div>
        </header>

        {/* Finger-Swipe Horizontal Track of 6 Ready-Made Trio Kits */}
        <div className="flex-1 min-h-0 flex flex-col justify-between max-w-md w-full mx-auto px-3 py-2.5">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            data-testid="mobile-kit-swipe-track"
            className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar touch-pan-x rounded-[26px]"
          >
            {MOBILE_RITUAL_KITS.map((kit) => {
              const soapDisplay = getSoapDisplay(kit.soap);
              const bombName = lang === 'th' ? kit.bomb.nameTh : kit.bomb.nameEn;
              const candleName = lang === 'th' ? kit.candle.nameTh : kit.candle.nameEn;
              const title = lang === 'th' ? kit.titleTh : kit.titleEn;
              const moodHeadline = lang === 'th' ? kit.moodHeadlineTh : kit.moodHeadlineEn;
              const scentSummary = lang === 'th' ? kit.scentSummaryTh : kit.scentSummaryEn;
              const activeBadge = lang === 'th' ? kit.activeBadgeTh : kit.activeBadgeEn;
              const lineLabel =
                kit.line === 'bright'
                  ? t.brightColTitle
                  : kit.line === 'dark'
                    ? t.darkColTitle
                    : t.occasionsColTitle;
              const isOrdered = orderedKitId === kit.id;
              const isPriceRevealed = priceMode === 'upfront' || revealedKitId === kit.id;

              return (
                <article
                  key={kit.id}
                  data-testid={`mobile-kit-slide-${kit.setNumber}`}
                  className="w-full shrink-0 snap-center h-full px-0.5 flex flex-col"
                >
                  <div className="luxury-3d-card flex-1 min-h-0 flex flex-col justify-between overflow-y-auto no-scrollbar bg-[var(--surface-card)]">
                    {/* 4-Square Quartet Photo Showcase: 1. Bar Soap, 2. Bath Bomb, 3. 50/50 Candle, 4. Marble Chest (all 4 items inside) */}
                    <div className="grid grid-cols-2 gap-1.5 p-2 bg-[var(--surface)]/75 shrink-0">
                      {/* Square 1: 50/50 Bar Soap */}
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]">
                        <ResilientImage
                          src={kit.soap.imageUrl}
                          alt={soapDisplay.name}
                          fallbackTitle={soapDisplay.name}
                          fallbackGradient={kit.soap.fallbackGradient}
                          className="w-full h-full object-cover"
                        />
                        {onZoomImage && (
                          <button
                            type="button"
                            onClick={() =>
                              onZoomImage({
                                src: kit.soap.imageUrl,
                                alt: soapDisplay.name,
                                title: soapDisplay.name,
                                activeBadge,
                                fallbackGradient: kit.soap.fallbackGradient,
                              })
                            }
                            aria-label={`${t.zoom4kLabel} ${soapDisplay.name}`}
                            className="absolute top-1.5 right-1.5 px-1.5 h-5 rounded-full bg-black/75 text-white text-[9px] font-bold inline-flex items-center gap-0.5 border border-white/25 cursor-pointer"
                          >
                            <ZoomIn className="w-2.5 h-2.5" />
                            <span>4K</span>
                          </button>
                        )}
                        <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/88 via-black/45 to-transparent text-white">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-amber-200 truncate">
                            1. {t.mobileKitsBarLabel}
                          </p>
                          <p className="font-serif text-[11px] font-bold leading-tight truncate">
                            {soapDisplay.name}
                          </p>
                        </div>
                      </div>

                      {/* Square 2: Mineral Salt Bath Bomb */}
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]">
                        <ResilientImage
                          src={kit.bomb.imageUrl}
                          alt={bombName}
                          fallbackTitle={bombName}
                          fallbackGradient={kit.bomb.fallbackGradient}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/88 via-black/45 to-transparent text-white">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-amber-200 truncate">
                            2. {t.mobileKitsBombLabel}
                          </p>
                          <p className="font-serif text-[11px] font-semibold leading-tight truncate">
                            {bombName}
                          </p>
                        </div>
                      </div>

                      {/* Square 3: Matching 50/50 Aromatic Candle */}
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]">
                        <img
                          src={kit.candle.imageUrl}
                          alt={candleName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/88 via-black/45 to-transparent text-white">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-amber-200 inline-flex items-center gap-0.5 truncate">
                            <Flame className="w-2.5 h-2.5 shrink-0" />
                            <span>3. {t.mobileKitsCandleLabel}</span>
                          </p>
                          <p className="font-serif text-[11px] font-semibold leading-tight truncate">
                            {candleName}
                          </p>
                        </div>
                      </div>

                      {/* Square 4: Marble Chest Box with 4 Items Inside (Bar + Bomb + Candle + Loofah) */}
                      <div
                        data-testid={`mobile-kit-chest-square-${kit.setNumber}`}
                        className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]"
                      >
                        <img
                          src={kit.marbleChestImageUrl}
                          alt={lang === 'th' ? kit.chestTitleTh : kit.chestTitleEn}
                          className="w-full h-full object-cover"
                        />
                        {onZoomImage && (
                          <button
                            type="button"
                            onClick={() =>
                              onZoomImage({
                                src: kit.marbleChestImageUrl,
                                alt: lang === 'th' ? kit.chestTitleTh : kit.chestTitleEn,
                                title: lang === 'th' ? kit.chestTitleTh : kit.chestTitleEn,
                                activeBadge: t.mobileKitsChestItemsLine,
                              })
                            }
                            aria-label={`${t.zoom4kLabel} ${lang === 'th' ? kit.chestTitleTh : kit.chestTitleEn}`}
                            className="absolute top-1.5 right-1.5 px-1.5 h-5 rounded-full bg-black/75 text-white text-[9px] font-bold inline-flex items-center gap-0.5 border border-white/25 cursor-pointer"
                          >
                            <ZoomIn className="w-2.5 h-2.5" />
                            <span>4K</span>
                          </button>
                        )}
                        <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-amber-200 truncate">
                            4. {t.mobileKitsChestLabel}
                          </p>
                          <p className="font-serif text-[10.5px] font-semibold leading-tight truncate">
                            + {lang === 'th' ? kit.loofahNameTh : kit.loofahNameEn}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Boxed Product Info + Smart Price Switch Content */}
                    <div className="p-3.5 flex-1 min-h-0 flex flex-col justify-between gap-2.5 bg-[var(--surface-card)]">
                      <div className="space-y-1.5 min-h-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                            style={{ backgroundColor: accentHex, color: accentTextHex }}
                          >
                            0{kit.setNumber} · {lineLabel}
                          </span>

                          {priceMode === 'upfront' ? (
                            <div className="inline-flex items-baseline gap-1.5 tabular-figures">
                              <span className="font-serif text-lg font-bold text-[var(--ink)]">
                                {formatThb(kit.kitPriceThb)}
                              </span>
                              <span className="text-[10.5px] line-through text-[var(--muted)]">
                                {formatThb(kit.compareAtThb)}
                              </span>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedKitId((curr) => (curr === kit.id ? null : kit.id))
                              }
                              className="px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[10.5px] font-semibold text-[var(--ink)] cursor-pointer tabular-figures"
                            >
                              {isPriceRevealed
                                ? `${formatThb(kit.kitPriceThb)} (${t.mobileKitsKitSave})`
                                : t.priceRevealTapLabel}
                            </button>
                          )}
                        </div>

                        <h2 className="rainbow-sparkle-text font-serif text-xl font-bold leading-snug">
                          {title}
                        </h2>

                        <p className="text-xs font-medium text-[var(--ink)] leading-snug">
                          {moodHeadline}
                        </p>

                        <div className="p-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/80 space-y-1">
                          <p
                            className="text-[10.5px] font-semibold inline-flex items-center gap-1 tabular-figures"
                            style={{ color: accentHex }}
                          >
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span>{activeBadge}</span>
                          </p>
                          <p className="text-[11px] text-[var(--ink)]/90 leading-snug line-clamp-2">
                            {scentSummary}
                          </p>
                        </div>

                        {/* Toggled Right Mode: Smart 4-Piece Quartet Itemized Breakdown */}
                        {priceMode === 'toggled' && (
                          <div
                            data-testid="kit-breakdown-box"
                            className="p-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 grid grid-cols-4 gap-1 text-center tabular-figures"
                          >
                            <div className="px-1 py-1 rounded-lg bg-[var(--surface-card)] border border-[var(--border)]">
                              <p className="text-[9px] text-[var(--muted)] truncate">
                                {t.mobileKitsBarLabel}
                              </p>
                              <p className="text-[11px] font-bold text-[var(--ink)]">
                                {formatThb(kit.soap.priceUsd)}
                              </p>
                            </div>
                            <div className="px-1 py-1 rounded-lg bg-[var(--surface-card)] border border-[var(--border)]">
                              <p className="text-[9px] text-[var(--muted)] truncate">
                                {t.mobileKitsBombLabel}
                              </p>
                              <p className="text-[11px] font-bold text-[var(--ink)]">
                                {formatThb(kit.bomb.priceThb)}
                              </p>
                            </div>
                            <div className="px-1 py-1 rounded-lg bg-[var(--surface-card)] border border-[var(--border)]">
                              <p className="text-[9px] text-[var(--muted)] truncate">
                                {t.mobileKitsCandleLabel}
                              </p>
                              <p className="text-[11px] font-bold text-[var(--ink)]">
                                {formatThb(kit.candlePriceThb)}
                              </p>
                            </div>
                            <div className="px-1 py-1 rounded-lg bg-[var(--surface-card)] border border-[var(--border)]">
                              <p className="text-[9px] text-[var(--muted)] truncate">
                                {t.mobileKitsLoofahLabel}
                              </p>
                              <p className="text-[10.5px] font-bold" style={{ color: accentHex }}>
                                {t.bagComplimentary}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Thumb-Zone Single-Tap Complete Trio Kit Order CTA */}
                      <div className="space-y-1.5 pt-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleOrderClick(kit)}
                          data-testid={`order-mobile-kit-${kit.setNumber}`}
                          className="luxury-3d-pill w-full h-12 px-4 rounded-full text-sm font-bold transition-opacity hover:opacity-92 cursor-pointer whitespace-nowrap tabular-figures inline-flex items-center justify-center gap-2"
                          style={{ backgroundColor: accentHex, color: accentTextHex }}
                        >
                          {isOrdered ? (
                            <>
                              <Check className="w-4 h-4 shrink-0" />
                              <span>{t.mobileKitsOrderedBtn}</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4 shrink-0" />
                              <span>
                                {priceMode === 'upfront'
                                  ? `${t.mobileKitsOrderBtn} · ${formatThb(kit.kitPriceThb)}`
                                  : `${t.mobileKitsOrderBtn} (${t.mobileKitsKitSave})`}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Swipe Controls: 6 Kit Indicator Dots + Prev/Next + Enter Full Site Link */}
          <div className="shrink-0 pt-2 pb-[max(0.35rem,env(safe-area-inset-bottom))] space-y-1.5">
            <div className="px-3 py-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-card)]/95 backdrop-blur-md flex items-center justify-between gap-2 shadow-sm">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous set"
                className="w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] flex items-center justify-center disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="6 Ritual Kits">
                {MOBILE_RITUAL_KITS.map((kit, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={kit.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Set ${kit.setNumber}`}
                      onClick={() => scrollToSlide(idx)}
                      className="h-7 px-2 rounded-full text-[10.5px] font-bold transition-all cursor-pointer tabular-figures"
                      style={{
                        backgroundColor: active ? accentHex : 'var(--surface)',
                        color: active ? accentTextHex : 'var(--ink)',
                        border: active ? 'none' : '1px solid var(--border)',
                      }}
                    >
                      {kit.setNumber}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === MOBILE_RITUAL_KITS.length - 1}
                aria-label="Next set"
                className="w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] flex items-center justify-center disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onCloseEnterFullSite}
              className="w-full py-2 px-4 rounded-xl border border-[var(--border)] bg-[var(--surface-card)]/94 text-xs font-semibold text-[var(--ink)] hover:border-[var(--ink)]/35 transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <span>{t.mobileKitsEnterSiteBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
};
