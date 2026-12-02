import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../data/i18n';

export type MobilePriceDisplayMode = 'upfront' | 'toggled';

interface MobilePriceSwitchProps {
  mode: MobilePriceDisplayMode;
  onChange: (next: MobilePriceDisplayMode) => void;
  accentHex: string;
  accentTextHex: string;
  leftLabel?: string;
  rightLabel?: string;
  compact?: boolean;
}

export const MobilePriceSwitch: React.FC<MobilePriceSwitchProps> = ({
  mode,
  onChange,
  accentHex,
  accentTextHex,
  leftLabel,
  rightLabel,
  compact = false,
}) => {
  const { t } = useLanguage();
  const resolvedLeft = leftLabel ?? t.priceUpfrontLabel;
  const resolvedRight = rightLabel ?? t.priceToggledLabel;
  const isToggledRight = mode === 'toggled';

  return (
    <div
      role="group"
      aria-label={t.priceMenuLabel}
      data-testid="mobile-price-switch"
      className={`relative inline-grid grid-cols-2 items-center p-1 rounded-full border border-[var(--border)] bg-[var(--surface-card)]/96 shadow-sm select-none ${
        compact ? 'min-w-[168px]' : 'w-full max-w-[260px]'
      }`}
    >
      <motion.span
        aria-hidden="true"
        layout
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full shadow-sm pointer-events-none"
        style={{
          left: isToggledRight ? 'calc(50% + 1px)' : '4px',
          backgroundColor: accentHex,
        }}
      />

      <button
        type="button"
        role="switch"
        aria-checked={!isToggledRight}
        data-testid="price-switch-upfront"
        onClick={() => onChange('upfront')}
        className={`relative z-10 px-2.5 ${
          compact ? 'h-8 text-[10.5px]' : 'h-9 text-xs'
        } rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap text-center`}
        style={{ color: !isToggledRight ? accentTextHex : 'var(--ink)' }}
      >
        {resolvedLeft}
      </button>

      <button
        type="button"
        role="switch"
        aria-checked={isToggledRight}
        data-testid="price-switch-toggled"
        onClick={() => onChange('toggled')}
        className={`relative z-10 px-2.5 ${
          compact ? 'h-8 text-[10.5px]' : 'h-9 text-xs'
        } rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap text-center`}
        style={{ color: isToggledRight ? accentTextHex : 'var(--ink)' }}
      >
        {resolvedRight}
      </button>
    </div>
  );
};
