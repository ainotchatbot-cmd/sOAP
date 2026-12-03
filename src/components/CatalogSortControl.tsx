import React from 'react';
import { ArrowUpDown, ChevronDown } from 'lucide-react';
import { useLanguage } from '../data/i18n';
import type { CatalogSortMode } from '../utils/catalogSort';

interface CatalogSortControlProps {
  value: CatalogSortMode;
  onChange: (next: CatalogSortMode) => void;
  accentHex: string;
  compact?: boolean;
  hidePriceOptions?: boolean;
  className?: string;
}

export const CatalogSortControl: React.FC<CatalogSortControlProps> = ({
  value,
  onChange,
  accentHex,
  compact = false,
  hidePriceOptions = false,
  className = '',
}) => {
  const { lang, t } = useLanguage();

  const options: { id: CatalogSortMode; label: string }[] = [
    { id: 'curated', label: t.sortEdition },
    { id: 'bestselling', label: lang === 'th' ? 'ขายดีที่สุด' : 'Most Loved' },
    ...(hidePriceOptions
      ? []
      : [
          { id: 'price-asc' as const, label: lang === 'th' ? 'ราคา: น้อย → มาก' : 'Price: Low → High' },
          { id: 'price-desc' as const, label: lang === 'th' ? 'ราคา: มาก → น้อย' : 'Price: High → Low' },
        ]),
    { id: 'scent-desc', label: t.sortScentDesc },
    { id: 'gold-tone', label: t.sortGoldLeaf },
    { id: 'name-asc', label: t.sortNameAsc },
  ];

  return (
    <label
      className={`relative inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 hover:border-[var(--ink)]/30 transition-colors cursor-pointer shrink-0 ${
        compact ? 'h-8 pl-2.5 pr-2 text-[11px]' : 'h-9 sm:h-8 pl-3 pr-2.5 text-xs'
      } ${className}`}
    >
      <ArrowUpDown className="w-3.5 h-3.5 shrink-0" style={{ color: accentHex }} aria-hidden="true" />
      <span className="text-[var(--muted)] font-medium hidden sm:inline shrink-0">
        {t.sortLabel}:
      </span>
      <select
        value={value}
        aria-label={t.sortLabel}
        onChange={(e) => onChange(e.target.value as CatalogSortMode)}
        className="appearance-none bg-transparent pr-4 font-semibold text-[var(--ink)] focus:outline-none cursor-pointer truncate max-w-[140px] sm:max-w-[180px]"
      >
        {options.map((opt) => (
          <option
            key={opt.id}
            value={opt.id}
            style={{
              backgroundColor: 'var(--surface-card)',
              color: 'var(--ink)',
            }}
          >
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="w-3 h-3 text-[var(--muted)] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
    </label>
  );
};
