import React, { useEffect } from 'react';
import type { ArtEraId } from '../data/memberVaultCatalog';

export type SeoCatalogMode = 'soaps' | 'bath-bombs' | 'fruit-duos' | 'category-2' | ArtEraId;

interface SeoHeadSyncProps {
  catalogMode: SeoCatalogMode;
  lang: 'th' | 'en';
}

interface ModeSeoMeta {
  titleEn: string;
  titleTh: string;
  descEn: string;
  descTh: string;
  photoFilename: string;
  collectionNameEn: string;
  collectionNameTh: string;
}

const ORIGIN_URL = 'https://gentlebubblebyar.com';

const MODE_SEO_META: Record<SeoCatalogMode, ModeSeoMeta> = {
  soaps: {
    titleEn: 'GentleBubble by AR — 24k Gold Leaf 50/50 Botanical Soaps & Marble Coffrets',
    titleTh: 'GentleBubble by AR — สบู่ 50/50 ทองคำ 24K ครึ่งเจลใสครึ่งครีม และหีบหินอ่อน',
    descEn:
      'Hand-poured 50/50 translucent crystal gel and whipped organic butter soaps with 24k gold leaf, carved scrub grooves, mineral salt bath bombs, and matching marble chests.',
    descTh:
      'สบู่ทำมือผสาน 50/50 ครึ่งเจลใสทองคำ 24K และครึ่งครีมบัตเตอร์นุ่ม พร้อมร่องแกะสลักขัดผิว บาธบอมบ์เกลือแร่ และหีบหินอ่อนคู่เทียนหอม 50/50',
    photoFilename: 'wood_plate_gentle_bubble_logo_1794708237063.jpg',
    collectionNameEn: '50/50 Half-Crystal & Gold Leaf Signature Soaps',
    collectionNameTh: 'คอลเลกชันสบู่ซิกเนเจอร์ 50/50 ครึ่งเจลใสและทองคำ 24K',
  },
  'bath-bombs': {
    titleEn: 'Mineral Salt Bath Bombs & Matching Candles | GentleBubble by AR',
    titleTh: 'บาธบอมบ์ผลึกเกลือแร่และเทียนหอม 50/50 | GentleBubble by AR',
    descEn:
      'Slow-risen bath spheres with translucent bath salt crystals, carved fast-dissolve spiral grooves, cellar wines, and silk milk botanicals for deeply soothing warm-water soaks.',
    descTh:
      'บาธบอมบ์ผลึกเกลือแร่โปร่งแสงแกะร่องเกลียวละลายนุ่ม ผสานน้ำนมอ่อนโยนและสารสกัดพฤกษศาสตร์ เพื่อค่ำคืนอาบน้ำแสนผ่อนคลาย',
    photoFilename: 'bb2_1_bright_1795400894994.jpg',
    collectionNameEn: 'Carved Spiral & Mineral Salt Bath Bombs',
    collectionNameTh: 'บาธบอมบ์ผลึกเกลือแร่และร่องเกลียวละลายน้ำอุ่น',
  },
  'fruit-duos': {
    titleEn: 'Fruit Duos & Dead Sea Kelp Botanical Soaps | GentleBubble by AR',
    titleTh: 'สบู่ฟรุ๊ตดูโอ มะม่วง สตรอว์เบอร์รี่ และแร่เดดซี | GentleBubble by AR',
    descEn:
      'Alphonso mango, alpine strawberry, and mineral-rich Dead Sea mud with Valrhona cacao poured 50/50 for sunlit radiance and evening grounding.',
    descTh:
      'ความฉ่ำใสของมะม่วงอัลฟองโซ สตรอว์เบอร์รี่ และโคลนทะเลเดดซีคู่ดาร์กโกโก้ เทผสาน 50/50 เพื่อผิวโกลว์นุ่มเนียนตลอดวัน',
    photoFilename: 'duo_mangifera_mango_1794709391003.jpg',
    collectionNameEn: 'Orchard Fruit Duos & Dead Sea Cacao Collection',
    collectionNameTh: 'คอลเลกชันผลไม้ดูโอและแร่ธาตุทะเลเดดซี',
  },
  'category-2': {
    titleEn: 'Bright Dual-Accent 50/50 Archive & Full Catalog | GentleBubble by AR',
    titleTh: 'คลังสบู่คู่สีไบรท์ 50/50 และตำรับครบชุด | GentleBubble by AR',
    descEn:
      'Explore all Bright Dual-Accent 50/50 translucent-to-cream soaps, 24k gold bars, mineral bath bombs, and 4-piece Roman marble quartet gift chests.',
    descTh:
      'สำรวจสบู่คู่สีไบรท์ 50/50 ครึ่งเจลใสครึ่งครีมครบทุกคู่สี พร้อมบาธบอมบ์และหีบหินอ่อน 4 ชิ้นเข้าคู่กลิ่นและสี',
    photoFilename: 'bright_half_honey_rose_1796199722382.jpg',
    collectionNameEn: 'Dual-Accent 50/50 Complete Soap & Bath Bomb Archive',
    collectionNameTh: 'คลังสบู่คู่สีไบรท์ครึ่งใสครึ่งครีมและตำรับครบชุด',
  },
  medieval: {
    titleEn: 'Medieval Abbey Apothecary Soaps & Nero Chests | GentleBubble by AR',
    titleTh: 'คอลเลกชันศิลปะยุคกลาง และหีบหินอ่อนดำ | GentleBubble by AR',
    descEn:
      'Candlelit abbey herbs, honeyed resin, and heirloom 50/50 soaps paired with mineral bath bombs in carved Nero Marquina marble coffrets.',
    descTh:
      'กลิ่นสมุนไพรโบราณ น้ำผึ้งป่า และแสงเทียนแห่งวิหารยุคกลาง จับคู่สบู่ 50/50 กับบาธบอมบ์ในหีบหินอ่อนดำแกะสลัก',
    photoFilename: 'marble_chest_quartet_box_1796143828924.jpg',
    collectionNameEn: 'Medieval Art Era Bathing Pairings',
    collectionNameTh: 'คอลเลกชันศิลปะยุคกลาง',
  },
  renaissance: {
    titleEn: 'Renaissance Marble Villa Soaps & Bath Bombs | GentleBubble by AR',
    titleTh: 'คอลเลกชันศิลปะเรอเนซองส์ และหีบหินอ่อนขาว | GentleBubble by AR',
    descEn:
      'Sunlit Florentine citrus blossom, almond cream, and Calacatta marble bath rituals uniting 50/50 gold leaf bars and mineral spheres.',
    descTh:
      'ความอ่อนโยนของดอกส้มอิตาเลียน น้ำนมอัลมอนด์ และหินอ่อนคาลากัตตา ผสานสบู่ทองคำ 24K และบาธบอมบ์',
    photoFilename: 'candle_sunlit_mango_gold_1795631206370.jpg',
    collectionNameEn: 'Renaissance Art Era Bathing Pairings',
    collectionNameTh: 'คอลเลกชันศิลปะเรอเนซองส์',
  },
  baroque: {
    titleEn: 'Baroque Nocturne Velvet & Gold Leaf Soaps | GentleBubble by AR',
    titleTh: 'คอลเลกชันศิลปะบาโรก และทองคำ 24K | GentleBubble by AR',
    descEn:
      'Opulent gilded jasmine, roasted cacao crema, and dramatic 50/50 chiaroscuro soap pairings poured for unhurried evening rituals.',
    descTh:
      'ความหรูหราของดอกมะลิทองคำ ดาร์กโกโก้ และสบู่ 50/50 ทูโทนอันวิจิตรสำหรับค่ำคืนอันแสนพิเศษ',
    photoFilename: 'tall_bar_sambuca_gold_1794695031750.jpg',
    collectionNameEn: 'Baroque Art Era Bathing Pairings',
    collectionNameTh: 'คอลเลกชันศิลปะบาโรก',
  },
  romanticism: {
    titleEn: 'Romanticism Rose Dew & Cloud Milk Rituals | GentleBubble by AR',
    titleTh: 'คอลเลกชันศิลปะโรแมนติก และกุหลาบดามัสก์ | GentleBubble by AR',
    descEn:
      'Dreamy Damascus rose milk, soft mist, and rose-gold crystal soaps crafted for gentle sensitive skin care.',
    descTh:
      'ความหวานละมุนของนมกุหลาบดามัสก์ หมอกยามรุ่งอรุณ และสบู่คริสตัลโรสโกลด์ 24K ที่โอบกอดผิวอย่างอ่อนโยน',
    photoFilename: 'candle_rosewood_silk_1795631222845.jpg',
    collectionNameEn: 'Romanticism Art Era Bathing Pairings',
    collectionNameTh: 'คอลเลกชันศิลปะโรแมนติก',
  },
  enlightenment: {
    titleEn: 'Enlightenment Morning Tea & Jasmine Soaps | GentleBubble by AR',
    titleTh: 'คอลเลกชันศิลปะภูมิธรรม ชาขาวและมะลิ | GentleBubble by AR',
    descEn:
      'Lucid botanical balance, quiet white tea mist, and checkered marble bath rituals crafted for serene mornings.',
    descTh:
      'ความสมดุลอันบริสุทธิ์ของใบชาขาว ละอองน้ำค้างยามเช้า และหีบหินอ่อนลายตารางที่มอบความสงบสบายใจ',
    photoFilename: 'case_checkered_holidays_1795631191290.jpg',
    collectionNameEn: 'Enlightenment Art Era Bathing Pairings',
    collectionNameTh: 'คอลเลกชันศิลปะยุคภูมิธรรม',
  },
};

function upsertMetaTag(attrName: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const SeoHeadSync: React.FC<SeoHeadSyncProps> = ({ catalogMode, lang }) => {
  useEffect(() => {
    const meta = MODE_SEO_META[catalogMode] ?? MODE_SEO_META.soaps;
    const title = lang === 'th' ? meta.titleTh : meta.titleEn;
    const description = lang === 'th' ? meta.descTh : meta.descEn;
    const canonicalUrl =
      catalogMode === 'soaps'
        ? `${ORIGIN_URL}/`
        : `${ORIGIN_URL}/?category=${encodeURIComponent(catalogMode)}`;
    const imageUrl = `${ORIGIN_URL}/gallery-photos/${meta.photoFilename}`;

    document.documentElement.lang = lang;
    document.title = title;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:locale', lang === 'th' ? 'th_TH' : 'en_US');
    upsertMetaTag('property', 'og:image', imageUrl);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', imageUrl);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const ldScriptId = 'dynamic-collection-ldjson';
    let scriptEl = document.getElementById(ldScriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = ldScriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const structuredPayload = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collection`,
      url: canonicalUrl,
      name: lang === 'th' ? meta.collectionNameTh : meta.collectionNameEn,
      description,
      inLanguage: lang === 'th' ? 'th-TH' : 'en-US',
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: imageUrl,
        contentUrl: imageUrl,
        name: title,
        caption: description,
        copyrightHolder: {
          '@type': 'Organization',
          name: 'GentleBubble by AR',
        },
        creator: {
          '@type': 'Person',
          name: 'Archawee Ratchakom',
        },
      },
      isPartOf: {
        '@id': `${ORIGIN_URL}/#website`,
      },
    };

    scriptEl.textContent = JSON.stringify(structuredPayload);
  }, [catalogMode, lang]);

  return null;
};
