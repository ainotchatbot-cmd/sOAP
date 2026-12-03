import { SOAP_BY_ID, SoapCreation } from './soaps';
import { BATH_BOMB_BY_ID, BathBombCreation } from './bathBombs';
import { AromaticCandlePair, getMatchingCandleForLine } from './aromaticCandles';
import type { SoapLineKey } from './palette';
import marbleChestQuartetImg from '../assets/images/marble_chest_quartet_box_1796143828924.jpg';

export interface MobileRitualKit {
  id: string;
  setNumber: number;
  line: SoapLineKey;
  titleEn: string;
  titleTh: string;
  moodHeadlineEn: string;
  moodHeadlineTh: string;
  scentSummaryEn: string;
  scentSummaryTh: string;
  activeBadgeEn: string;
  activeBadgeTh: string;
  chestTitleEn: string;
  chestTitleTh: string;
  loofahNameEn: string;
  loofahNameTh: string;
  soapId: string;
  bombId: string;
  kitPriceThb: number;
  compareAtThb: number;
  candlePriceThb: number;
  accentColorHex: string;
}

export interface ResolvedMobileRitualKit extends MobileRitualKit {
  soap: SoapCreation;
  bomb: BathBombCreation;
  candle: AromaticCandlePair;
  marbleChestImageUrl: string;
}

const RAW_MOBILE_RITUAL_KITS: MobileRitualKit[] = [
  {
    id: 'mobile-kit-01-milk-glow',
    setNumber: 1,
    line: 'bright',
    titleEn: 'Morning Milk Glow Quartet',
    titleTh: 'เซ็ตหีบหินอ่อนน้ำนมยามเช้าผิวนุ่มสว่าง',
    moodHeadlineEn: 'Soft cloud lather, creamy coconut silk & sunny citrus breeze',
    moodHeadlineTh: 'ฟองนุ่มดุจเมฆ กลิ่นมะพร้าวละมุนคู่แสงซิตรัสสดใสยามเช้า',
    scentSummaryEn: 'Coconut 50/50 Bar · Goat Milk Sphere · Mango Candle · Marble Chest + Loofah',
    scentSummaryTh: 'สบู่น้ำนมมะพร้าว · บาธบอมบ์นมแพะ · เทียนมะม่วง · หีบหินอ่อน + บวบ 1 ชิ้น',
    activeBadgeEn: '4% Niacinamide + Fresh Coconut Milk',
    activeBadgeTh: 'ไนอาซินาไมด์ 4% + น้ำนมมะพร้าวสด',
    chestTitleEn: 'Calacatta Marble Chest (4 Items)',
    chestTitleTh: 'หีบหินอ่อนขาว ครบชุด 4 ชิ้น',
    loofahNameEn: 'Raw Egyptian Loofah',
    loofahNameTh: 'บวบอียิปต์ธรรมชาติ 1 ชิ้น',
    soapId: 'bright-coconut-pearl',
    bombId: 'bb-bright-goat-milk',
    kitPriceThb: 2250,
    compareAtThb: 2400,
    candlePriceThb: 650,
    accentColorHex: '#D97B29',
  },
  {
    id: 'mobile-kit-02-sunlit-rose-duo',
    setNumber: 2,
    line: 'bright',
    titleEn: 'Sunlit Yellow & Pink Jewel Quartet',
    titleTh: 'เซ็ตหีบหินอ่อนซันลิทเยลโลว์ & บลัชพิงค์',
    moodHeadlineEn: '50% sunlit honey-lemon crystal & 50% opaque blush damask rose cream',
    moodHeadlineTh: 'ครึ่งเจลใสเหลืองน้ำผึ้งมะนาว & ครึ่งครีมชมพูกุหลาบดามัสก์ 50/50',
    scentSummaryEn: 'Yellow Crystal & Pink Cream Bar · White Ginseng Sphere · Mango Candle · Chest + Loofah',
    scentSummaryTh: 'สบู่เหลืองใส-ครีมชมพู · บาธบอมบ์โสมขาว · เทียนมะม่วง · หีบหินอ่อน + บวบ 1 ชิ้น',
    activeBadgeEn: '4% Vitamin C + Damask Rosewater',
    activeBadgeTh: 'วิตามินซี 4% + น้ำกุหลาบดามัสก์',
    chestTitleEn: 'Calacatta Marble Chest (4 Items)',
    chestTitleTh: 'หีบหินอ่อนขาว ครบชุด 4 ชิ้น',
    loofahNameEn: 'Soft Golden Honey Loofah',
    loofahNameTh: 'บวบใยสีทองนุ่ม 1 ชิ้น',
    soapId: 'bright-duo-yellow-pink',
    bombId: 'bb-bright-white-ginseng',
    kitPriceThb: 2250,
    compareAtThb: 2400,
    candlePriceThb: 650,
    accentColorHex: '#D8843B',
  },
  {
    id: 'mobile-kit-03-midnight-cacao',
    setNumber: 3,
    line: 'dark',
    titleEn: 'Midnight Cacao Indulgence Quartet',
    titleTh: 'เซ็ตหีบหินอ่อนมิดไนท์โกโก้ผ่อนคลาย',
    moodHeadlineEn: 'Melt away evening fatigue in warm espresso-cacao & amber light',
    moodHeadlineTh: 'คลายความเหนื่อยล้าทั้งวันในฟองโกโก้เข้มและแสงเทียนอำพัน',
    scentSummaryEn: 'Espresso Noir 50/50 Bar · Cacao Sphere · Velvet Amber Candle · Marble Chest + Loofah',
    scentSummaryTh: 'สบู่เอสเปรสโซนัวร์ · บาธบอมบ์โกโก้ · เทียนโกโก้อำพัน · หีบหินอ่อน + บวบ 1 ชิ้น',
    activeBadgeEn: '2% Roasted Coffee + Cacao Butter',
    activeBadgeTh: 'กาแฟคั่ว 2% + โกโก้บัตเตอร์แท้',
    chestTitleEn: 'Nero Marquina Marble Chest (4 Items)',
    chestTitleTh: 'หีบหินอ่อนดำ ครบชุด 4 ชิ้น',
    loofahNameEn: 'Charcoal Hemp Loofah',
    loofahNameTh: 'บวบถ่านไม้ไผ่ธรรมชาติ 1 ชิ้น',
    soapId: 'dark-espresso-noir',
    bombId: 'bb-dark-cacao-banana',
    kitPriceThb: 2250,
    compareAtThb: 2400,
    candlePriceThb: 650,
    accentColorHex: '#8E3843',
  },
  {
    id: 'mobile-kit-04-ruby-wine',
    setNumber: 4,
    line: 'dark',
    titleEn: 'Velvet Pomegranate & Wine Quartet',
    titleTh: 'เซ็ตหีบหินอ่อนทับทิมและไวน์แดง',
    moodHeadlineEn: 'Rich berry warmth & mineral soak for deeply pampered skin',
    moodHeadlineTh: 'แช่ตัวในไวน์แดงและทับทิมอุ่นลึก เติมความเนียนนุ่มก่อนเข้านอน',
    scentSummaryEn: 'Pomegranate Ruby Bar · Red Wine Sphere · Velvet Cacao Candle · Marble Chest + Loofah',
    scentSummaryTh: 'สบู่ทับทิมแดง · บาธบอมบ์ไวน์แดง · เทียนโกโก้อำพัน · หีบหินอ่อน + บวบ 1 ชิ้น',
    activeBadgeEn: '3% Red Grape + Botanical Pomegranate',
    activeBadgeTh: 'องุ่นแดง 3% + ทับทิมออร์แกนิก',
    chestTitleEn: 'Nero Marquina Marble Chest (4 Items)',
    chestTitleTh: 'หีบหินอ่อนดำ ครบชุด 4 ชิ้น',
    loofahNameEn: 'Charcoal Silk Loofah',
    loofahNameTh: 'บวบใยชาร์โคลนุ่ม 1 ชิ้น',
    soapId: 'dark-pomegranate-ruby',
    bombId: 'bb-dark-red-wine',
    kitPriceThb: 2250,
    compareAtThb: 2400,
    candlePriceThb: 650,
    accentColorHex: '#9E2434',
  },
  {
    id: 'mobile-kit-05-rose-gala',
    setNumber: 5,
    line: 'holiday',
    titleEn: 'Rose Champagne Romance Quartet',
    titleTh: 'เซ็ตหีบหินอ่อนแชมเปญกุหลาบโรแมนติก',
    moodHeadlineEn: 'Blush damask rose petals, sparkling fizz & 24k pink gold glow',
    moodHeadlineTh: 'กลีบกุหลาบดามัสก์ ฟองแชมเปญละมุน และทองโรสโกลด์ 24K',
    scentSummaryEn: 'Valentine Rose Bar · Rose Champagne Sphere · Strawberry Candle · Marble Chest + Loofah',
    scentSummaryTh: 'สบู่กุหลาบวาเลนไทน์ · บาธบอมบ์กุหลาบแชมเปญ · เทียนสตรอว์เบอร์รี · หีบหินอ่อน + บวบ 1 ชิ้น',
    activeBadgeEn: '4% Damask Rose + Bright Vitamin C',
    activeBadgeTh: 'กุหลาบดามัสก์ 4% + วิตามินซี',
    chestTitleEn: 'Checkered Marble Chest (4 Items)',
    chestTitleTh: 'หีบหินอ่อนลายหมากรุก ครบ 4 ชิ้น',
    loofahNameEn: 'Soft Silk Bath Loofah',
    loofahNameTh: 'บวบใยไหมสัมผัสนุ่ม 1 ชิ้น',
    soapId: 'holiday-valentine-rose',
    bombId: 'bb-holiday-valentine-rose',
    kitPriceThb: 2250,
    compareAtThb: 2400,
    candlePriceThb: 650,
    accentColorHex: '#C95474',
  },
  {
    id: 'mobile-kit-06-jasmine-lotus',
    setNumber: 6,
    line: 'holiday',
    titleEn: 'Thai Jasmine & Lotus Quartet',
    titleTh: 'เซ็ตหีบหินอ่อนมะลิไทยและบัวหลวง',
    moodHeadlineEn: 'Crisp jasmine mist, sacred lotus soak & sweet rose berry aura',
    moodHeadlineTh: 'กลิ่นมะลิสยามเย็นสดชื่น คู่ดอกบัวหลวงและเทียนหอมเบอร์รี่กุหลาบ',
    scentSummaryEn: 'Songkran Jasmine Bar · Lotus Sphere · Champagne Rose Candle · Marble Chest + Loofah',
    scentSummaryTh: 'สบู่มะลิสยาม · บาธบอมบ์บัวหลวง · เทียนเบอร์รี่กุหลาบ · หีบหินอ่อน + บวบ 1 ชิ้น',
    activeBadgeEn: '5% Jasmine Rice + Sacred Lotus',
    activeBadgeTh: 'น้ำนมข้าวมะลิ 5% + ดอกบัวหลวง',
    chestTitleEn: 'Checkered Marble Chest (4 Items)',
    chestTitleTh: 'หีบหินอ่อนลายหมากรุก ครบ 4 ชิ้น',
    loofahNameEn: 'Golden Silk Bath Loofah',
    loofahNameTh: 'บวบธรรมชาติสีทอง 1 ชิ้น',
    soapId: 'holiday-songkran-water',
    bombId: 'bb-holiday-loy-krathong',
    kitPriceThb: 2250,
    compareAtThb: 2400,
    candlePriceThb: 650,
    accentColorHex: '#B94D6C',
  },
];

export const MOBILE_RITUAL_KITS: ResolvedMobileRitualKit[] = RAW_MOBILE_RITUAL_KITS.map((kit) => {
  const soap = SOAP_BY_ID.get(kit.soapId) ?? Array.from(SOAP_BY_ID.values())[0];
  const bomb = BATH_BOMB_BY_ID.get(kit.bombId) ?? Array.from(BATH_BOMB_BY_ID.values())[0];
  const candle = getMatchingCandleForLine(kit.line);
  return {
    ...kit,
    soap,
    bomb,
    candle,
    marbleChestImageUrl: marbleChestQuartetImg,
  };
});
