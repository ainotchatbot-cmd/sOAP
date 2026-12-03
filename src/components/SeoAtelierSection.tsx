import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BookOpen, Sparkles } from 'lucide-react';
import { useLanguage } from '../data/i18n';
import type { ArtEraId } from '../data/memberVaultCatalog';

export type AtelierSummaryMode = 'soaps' | 'bath-bombs' | 'fruit-duos' | 'category-2' | ArtEraId;

interface SeoAtelierSectionProps {
  accentHex: string;
  accentTextHex?: string;
  activeMode?: AtelierSummaryMode;
  onSelectMode?: (mode: AtelierSummaryMode) => void;
}

interface AiSummaryResponse {
  ok: boolean;
  source?: string;
  topic?: string;
  headline: string;
  summary: string;
  ritualPairing: string;
  moodTags: string[];
}

type MoodOptionId = 'morning' | 'unwind' | 'gift';

export const SeoAtelierSection: React.FC<SeoAtelierSectionProps> = ({
  accentHex,
  accentTextHex = '#FFFFFF',
  activeMode = 'soaps',
  onSelectMode,
}) => {
  const { lang, t } = useLanguage();
  const [selectedMood, setSelectedMood] = useState<MoodOptionId>('unwind');
  const [summaryTopic, setSummaryTopic] = useState<AtelierSummaryMode>(activeMode);
  const [summaryData, setSummaryData] = useState<AiSummaryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setSummaryTopic(activeMode);
  }, [activeMode]);

  const getMoodPromptText = useCallback(
    (moodId: MoodOptionId) => {
      if (moodId === 'morning') {
        return lang === 'th'
          ? 'เติมพลังความสดใสผิวโกลว์ยามเช้าด้วยกลิ่นผลไม้และเจลใส'
          : 'bright morning radiance, uplifting citrus dew and luminous silk skin';
      }
      if (moodId === 'gift') {
        return lang === 'th'
          ? 'ของขวัญหีบหินอ่อนหรูหราครบชุด 4 ชิ้นพร้อมเทียนหอม'
          : 'thoughtful luxury gift presentation in a carved marble chest quartet';
      }
      return lang === 'th'
        ? 'อาบน้ำอุ่นคลายเหนื่อยล้ายามค่ำคืนด้วยฟองนุ่มและกลิ่นหอมผ่อนคลาย'
        : 'unhurried candlelit evening unwind with soft lather and calm botanical warmth';
    },
    [lang],
  );

  const fetchSummary = useCallback(
    async (topicToUse: AtelierSummaryMode, moodToUse: MoodOptionId) => {
      setIsLoading(true);
      try {
        const res = await fetch('/api/ai/summarize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: topicToUse,
            lang,
            mood: getMoodPromptText(moodToUse),
          }),
        });
        if (res.ok) {
          const json = (await res.json()) as AiSummaryResponse;
          if (json && json.headline && json.summary) {
            setSummaryData(json);
            setIsLoading(false);
            return;
          }
        }
      } catch {
        // Ignore network errors cleanly and let user retry or show fallback below
      }
      setSummaryData({
        ok: true,
        headline: t.seoGuideTitle,
        summary: t.seoGuideP1,
        ritualPairing:
          lang === 'th'
            ? 'สบู่ 50/50 ทองคำ 24K · บาธบอมบ์ผลึกเกลือแร่ · เทียนหอม 50/50 เข้าคู่สี'
            : '50/50 Gold Leaf Bar Soap · Mineral Salt Bath Bomb · Matching 50/50 Candle',
        moodTags:
          lang === 'th'
            ? ['ครึ่งเจลใสครึ่งครีม 50/50', 'ทองคำเปลวแท้ 24K', 'หีบหินอ่อน 4 ชิ้น']
            : ['50/50 Split Pour', '24k Gold Leaf', 'Marble Quartet Chest'],
      });
      setIsLoading(false);
    },
    [getMoodPromptText, lang, t.seoGuideP1, t.seoGuideTitle],
  );

  useEffect(() => {
    void fetchSummary(summaryTopic, selectedMood);
  }, [fetchSummary, summaryTopic, selectedMood]);

  const topicChoices: Array<{ id: AtelierSummaryMode; label: string }> = [
    { id: 'soaps', label: t.modeSoapsBtn },
    { id: 'bath-bombs', label: t.modeBathBombsBtn },
    { id: 'fruit-duos', label: t.modeFruitDuosBtn },
    { id: 'category-2', label: t.modeCategoryTwoBtn },
  ];

  const moodChoices: Array<{ id: MoodOptionId; label: string }> = [
    { id: 'morning', label: t.aiSummaryMoodMorning },
    { id: 'unwind', label: t.aiSummaryMoodUnwind },
    { id: 'gift', label: t.aiSummaryMoodGift },
  ];

  const handleJumpCollection = () => {
    onSelectMode?.(summaryTopic);
    const el = document.getElementById('collection');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="botanical-guide"
      aria-labelledby="seo-atelier-heading"
      className="cv-section relative z-10 border-t border-[var(--border)] bg-transparent text-[var(--ink)]"
    >
      <div className="atelier-container py-10 lg:py-12 2xl:py-16 space-y-6">
        {/* Interactive AI Ritual Brief & 3-Piece Pairing Summarizer */}
        <div className="luxury-3d-card p-5 sm:p-7 bg-[var(--surface-card)]/96 backdrop-blur-md space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div className="space-y-1">
              <p
                className="text-[11px] font-semibold tracking-[0.15em] uppercase inline-flex items-center gap-1.5"
                style={{ color: accentHex }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.aiSummaryEyebrow}</span>
              </p>
              <h2 className="font-serif text-xl sm:text-2xl font-medium text-[var(--ink)] leading-snug">
                {t.aiSummaryTitle}
              </h2>
              <p className="text-xs sm:text-[13px] text-[var(--muted)]">{t.aiSummaryDesc}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {moodChoices.map((mood) => {
                const active = selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => setSelectedMood(mood.id)}
                    className="px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: active ? accentHex : 'var(--surface)',
                      color: active ? accentTextHex : 'var(--ink)',
                      borderColor: active ? accentHex : 'var(--border)',
                    }}
                  >
                    {mood.label}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={isLoading}
                onClick={() => void fetchSummary(summaryTopic, selectedMood)}
                className="luxury-3d-pill px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 disabled:opacity-60"
                style={{ backgroundColor: accentHex, color: accentTextHex }}
              >
                <Sparkles className="w-3 h-3" />
                <span>{isLoading ? t.aiSummaryGeneratingBtn : t.aiSummaryGenerateBtn}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {topicChoices.map((choice) => {
              const selected = summaryTopic === choice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setSummaryTopic(choice.id)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected ? 'var(--surface)' : 'transparent',
                    borderColor: selected ? accentHex : 'var(--border)',
                    color: selected ? 'var(--ink)' : 'var(--muted)',
                  }}
                >
                  {choice.label}
                </button>
              );
            })}
          </div>

          <div className="min-h-[120px]">
            <AnimatePresence mode="wait">
              {summaryData && (
                <motion.div
                  key={`${summaryData.topic}-${summaryData.headline}-${selectedMood}-${lang}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                >
                  <div className="lg:col-span-7 space-y-2">
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-[var(--ink)] leading-snug">
                      {summaryData.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                      {summaryData.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {summaryData.moodTags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md border border-[var(--border)] bg-[var(--surface-card)] text-[10.5px] font-medium text-[var(--ink)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-xl border border-[var(--border)] bg-[var(--surface-card)] p-3.5 sm:p-4 space-y-2.5">
                    <p
                      className="text-[10px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: accentHex }}
                    >
                      {t.aiSummaryPairingLabel}
                    </p>
                    <p className="text-xs sm:text-[13px] font-medium text-[var(--ink)] leading-snug">
                      {summaryData.ritualPairing}
                    </p>
                    <button
                      type="button"
                      onClick={handleJumpCollection}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline cursor-pointer"
                      style={{ color: accentHex }}
                    >
                      <span>{t.aiSummaryOpenCollectionBtn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Rich Semantic Botanical Craft & Collection Links */}
        <article className="luxury-3d-card p-6 sm:p-8 bg-[var(--surface-card)]/94 backdrop-blur-md space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div className="space-y-1.5">
              <p
                className="text-[11px] font-semibold tracking-[0.15em] uppercase inline-flex items-center gap-1.5"
                style={{ color: accentHex }}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t.seoGuideEyebrow}</span>
              </p>
              <h2
                id="seo-atelier-heading"
                className="font-serif text-2xl sm:text-3xl font-medium text-[var(--ink)] leading-snug"
              >
                {t.seoGuideTitle}
              </h2>
            </div>

            <nav
              aria-label="Botanical Catalog Links"
              className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--muted)] shrink-0"
            >
              <a
                href="#collection"
                onClick={() => onSelectMode?.('soaps')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeSoapsBtn}
              </a>
              <a
                href="#collection"
                onClick={() => onSelectMode?.('bath-bombs')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeBathBombsBtn}
              </a>
              <a
                href="#collection"
                onClick={() => onSelectMode?.('fruit-duos')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeFruitDuosBtn}
              </a>
              <a
                href="#collection"
                onClick={() => onSelectMode?.('category-2')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeCategoryTwoBtn}
              </a>
              <a
                href="#collection"
                onClick={() => onSelectMode?.('medieval')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeMedievalBtn}
              </a>
              <a
                href="#collection"
                onClick={() => onSelectMode?.('renaissance')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeRenaissanceBtn}
              </a>
              <a
                href="#collection"
                onClick={() => onSelectMode?.('baroque')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeBaroqueBtn}
              </a>
              <a
                href="#collection"
                onClick={() => onSelectMode?.('romanticism')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeRomanticismBtn}
              </a>
              <a
                href="#collection"
                onClick={() => onSelectMode?.('enlightenment')}
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.modeEnlightenmentBtn}
              </a>
              <a
                href="#mailing-list"
                className="hover:text-[var(--ink)] transition-colors underline underline-offset-4"
              >
                {t.mailingEyebrow}
              </a>
            </nav>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 2xl:gap-8 text-xs sm:text-[13px] text-[var(--muted)] leading-relaxed">
            <p>{t.seoGuideP1}</p>
            <p>{t.seoGuideP2}</p>
            <p>{t.seoGuideP3}</p>
          </div>
        </article>
      </div>
    </section>
  );
};
