export const accessoryCategories = [
  { id: "safety", label: "لوازم ایمنی" },
  { id: "parts", label: "قطعات دوچرخه" },
  { id: "tools", label: "ابزار و نگهداری" },
] as const;

export type AccessoryCategory = (typeof accessoryCategories)[number]["id"];

export type Product = {
  id: string;
  name: string;
  detail: string;
  price: number;
  image: string;
  available: boolean;
  category: "bicycles" | AccessoryCategory;
  featured?: boolean;
};

export const bestSellers: Product[] = [
  { id: "trail", name: "دوچرخهٔ کوهستان تریل", detail: "هاردتیل · سایز ۲۹", price: 36900000, image: "/home/hero-original.webp", available: true, category: "bicycles", featured: true },
  { id: "road", name: "دوچرخهٔ کورسی اسپرت", detail: "بدنهٔ سبک · سایز ۵۴", price: 41500000, image: "/home/road-bike.webp", available: true, category: "bicycles" },
  { id: "summit", name: "دوچرخهٔ کوهستان سامیت", detail: "ترمز دیسکی · سایز ۲۷٫۵", price: 32800000, image: "/home/hero-original.webp", available: true, category: "bicycles" },
  { id: "touring", name: "دوچرخهٔ جاده تورینگ", detail: "مناسب مسیرهای طولانی", price: 38900000, image: "/home/road-bike.webp", available: false, category: "bicycles" },
];

export const accessories: Product[] = [
  { id: "helmet", name: "کلاه ایمنی دوچرخه‌سواری", detail: "بند قابل تنظیم", price: 1850000, image: "/home/helmet.webp", available: true, category: "safety" },
  { id: "crank", name: "طبق‌قامهٔ دوچرخه", detail: "مناسب دوچرخهٔ کوهستان", price: 4200000, image: "/home/crank.webp", available: true, category: "parts" },
  { id: "cassette", name: "خودروی ۱۱ سرعته", detail: "مناسب سیستم دندهٔ ۱۱ سرعته", price: 3490000, image: "/home/cassette.webp", available: true, category: "parts" },
  { id: "wheel", name: "چرخ جلو دوچرخه", detail: "سایز ۲۹ · مناسب ترمز دیسکی", price: 5650000, image: "/home/wheel.webp", available: false, category: "parts" },
  { id: "pump", name: "تلمبهٔ دستی دوچرخه", detail: "سبک و قابل حمل", price: 950000, image: "/home/pump.webp", available: true, category: "tools" },
];

export const collections = [
  { category: "safety", title: "ایمنی، استایل، آرامش", description: "تجهیزات ایمنی برای هر مسیر", image: "/home/helmet.webp", style: "red" },
  { category: "parts", title: "دقت و قدرت، در هر رکاب", description: "قطعات و لوازم دوچرخه", image: "/home/cassette.webp", style: "navy" },
] as const satisfies readonly { category: AccessoryCategory; title: string; description: string; image: string; style: string }[];

export const articles = [
  { id: "first-bike", title: "چطور اولین دوچرخه‌مان را انتخاب کنیم؟", description: "مسیر، اندازهٔ بدنه و نوع استفاده را قبل از انتخاب دوچرخه بررسی کنید.", image: "/home/journal-first-bike.webp", category: "راهنمای خرید" },
  { id: "road-care", title: "آماده‌سازی دوچرخه برای یک مسیر طولانی", description: "از فشار باد تایرها تا تنظیم ترمز، چند بررسی ساده برای شروع یک مسیر تازه.", image: "/home/journal-road-care.webp", category: "نگهداری" },
];
