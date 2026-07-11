import type { Category, City, Quest, Review } from "./types";

/* ------------------------------------------------------------------ */
/* Helpers — Persian numerals                                         */
/* ------------------------------------------------------------------ */
const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
export function toFa(input: number | string): string {
  return String(input).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}
export function faPrice(toman: number): string {
  // 95000 → ۹۵٬۰۰۰ تومان (Persian thousand separator ٬)
  const grouped = toman.toLocaleString("en-US");
  return `${toFa(grouped.replace(/,/g, "٬"))} تومان`;
}

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */
export const CATEGORIES: Category[] = [
  {
    id: "sightseeing",
    label: "گردشگری و دیدنی‌ها",
    labelEn: "Sightseeing",
    description: "شهر را از نزدیک بشناسید و دیدنی‌های اصلی را کشف کنید.",
    emoji: "🏛️",
  },
  {
    id: "hidden",
    label: "جواهرات پنهان",
    labelEn: "Hidden Gems",
    description: "اماکن کم‌تر شناخته‌شده و گوشه‌های ناشناخته شهر.",
    emoji: "💎",
  },
  {
    id: "escape",
    label: "بازی فرار",
    labelEn: "Escape Game",
    description: "از اتاق یا موقعیت محبوس رهایی یابید؛ معماها را حل کنید.",
    emoji: "🔓",
  },
  {
    id: "mystery",
    label: "معمای قتل",
    labelEn: "Murder Mystery",
    description: "یک پرونده جنایی قدیمی را باز کنید و قاتل را بیابید.",
    emoji: "🔍",
  },
  {
    id: "treasure",
    label: "شکار گنج",
    labelEn: "Treasure Hunt",
    description: "نقاشی‌نماها و سرنخ‌ها را دنبال کنید تا به گنج برسید.",
    emoji: "🗺️",
  },
  {
    id: "date",
    label: "قرار عاشقانه",
    labelEn: "Date Night",
    description: "یک قرار متفاوت و رمانتیک در دل شهر بسازید.",
    emoji: "❤️",
  },
  {
    id: "cafe",
    label: "کافه‌گردی",
    labelEn: "Pub & Cafe Crawl",
    description: "از کافه‌های محبوب و قدیمی شهر لذت ببرید.",
    emoji: "☕",
  },
  {
    id: "educational",
    label: "آموزشی و تفریحی",
    labelEn: "Educational",
    description: "درباره تاریخ و فرهنگ شهر، به‌صورت تعاملی یاد بگیرید.",
    emoji: "🎓",
  },
];

export const categoryLabel = (id: string): string =>
  CATEGORIES.find((c) => c.id === id)?.label ?? id;

export const difficultyLabel = (d: string): string =>
  ({ easy: "آسان", medium: "متوسط", hard: "سخت" }[d] ?? d);

/* ------------------------------------------------------------------ */
/* Cities                                                              */
/* ------------------------------------------------------------------ */
export const CITIES: City[] = [
  {
    id: "tehran",
    name: "تهران",
    nameEn: "Tehran",
    tagline: "پایتخت پویای ایران",
    description:
      "تهران، شهر تناقض‌ها؛ جایی که کوه‌های البرز به شهر مدرن می‌رسند و تاریخ هزارساله در کنار آسمان‌خراش‌ها نفس می‌کشد. در ماموریت‌های کوئستو، از برج آزادی تا کوچه‌های قدیمی بازار، تهران را به‌گونه‌ای می‌بینید که هرگز ندیده‌اید.",
    image: "/images/tehran.jpg",
    questCount: 8,
    bestSeason: "بهار و پاییز",
    highlights: [
      "برج آزادی",
      "کاخ گلستان",
      "بازار تهران",
      "خیابان ولیعصر",
      "برج میلاد",
      "نیاوران",
    ],
  },
  {
    id: "isfahan",
    name: "اصفهان",
    nameEn: "Isfahan",
    tagline: "نصف جهان",
    description:
      "اصفهان، شهری که در آن هر سنگ داستانی دارد. میدان نقش جهان، مساجد فیروزه‌ای و پل‌های تاریخی بر روی زاینده‌رود، بستر بی‌نظیری برای ماجراجویی‌های تعاملی فراهم می‌کنند. در کوئستو، اصفهان را نه به‌عنوان یک گردشگر، بلکه به‌عنوان یک کاشف تجربه کنید.",
    image: "/images/isfahan.jpg",
    questCount: 8,
    bestSeason: "بهار",
    highlights: [
      "میدان نقش جهان",
      "مسجد شیخ لطف‌الله",
      "سی‌وسه‌پل",
      "کاخ علی‌قاپو",
      "چهل‌ستون",
      "محله جلفا",
    ],
  },
];

export const cityById = (id: string): City | undefined =>
  CITIES.find((c) => c.id === id);

/* ------------------------------------------------------------------ */
/* Quests                                                              */
/* ------------------------------------------------------------------ */
export const QUESTS: Quest[] = [
  /* ============================= TEHRAN ============================= */
  {
    id: "t1",
    slug: "azadi-tower-quest",
    title: "رازهای برج آزادی",
    city: "tehran",
    category: "sightseeing",
    shortDescription:
      "از نماد تهران آغاز کنید و داستان معماری و تاریخ معاصر را در یک ماموریت تعاملی کشف کنید.",
    longDescription:
      "برج آزادی، نماد شهر تهران، میزبان اولین ماموریت شماست. در این کوئست، شما به یک محقق تاریخ تبدیل می‌شوید که باید با رمزگشایی از روی نقاشی‌نماها و تندیس‌ها، رازهای معماری پروژه‌های دهه پنجاه را کشف کند. هر ایستگاه سرنخی تازه از تاریخ معاصر ایران در اختیار شما می‌گذارد.",
    durationMin: 105,
    distanceKm: 2.4,
    language: "فارسی / انگلیسی",
    priceToman: 95000,
    rating: 4.8,
    reviewsCount: 312,
    difficulty: "easy",
    isFeatured: true,
    isBestseller: true,
    image: "/images/quest-tehran-sightseeing.jpg",
    highlights: [
      "گشت تعاملی اطراف برج آزادی",
      "آشنایی با معماری دهه ۵۰",
      "عکس‌های یادگاری در زوایای خاص",
      "مناسب خانواده و کودکان",
    ],
    stops: [
      {
        title: "ایستگاه ۱ — زیر گنبد آزادی",
        description:
          "داستان ساخت برج و معماری هوشمندانه آن را کشف کنید. اولین سرنخ زیر گنبد منتظر شماست.",
      },
      {
        title: "ایستگاه ۲ — باغ‌های اطراف",
        description:
          "با حل یک معمای بصری، مسیر به سوی باغ موزه حرکت می‌کند.",
      },
      {
        title: "ایستگاه ۳ — موزه دفاع مقدس",
        description: "سرنخ نهایی، شما را به یک دوران تاریخی خاص می‌برد.",
      },
    ],
    whatToBring: ["کفش راحت", "آب", "شارژر موبایل", "کلاه و کرم ضدآفتاب"],
    tags: ["تاریخ", "خانوادگی", "عکاسی"],
  },
  {
    id: "t2",
    slug: "old-tehran-hidden-alleys",
    title: "کوچه‌های فراموش‌شده تهران قدیم",
    city: "tehran",
    category: "hidden",
    shortDescription:
      "در دل بازار و محله‌های قدیمی، گوشه‌هایی از تهران را کشف کنید که در نقشه‌ها نیست.",
    longDescription:
      "تهران قدیم تنها برج میلاد و آزادی نیست. این کوئست شما را به کوچه‌پس‌کوچه‌های پاکه و هرندی، عمارت‌های مسعودیه و قنات‌های زیرزمینی می‌برد. سرنخ‌ها از روی کاشی‌ها، درهای چوبی و کتیبه‌ها خوانده می‌شوند.",
    durationMin: 150,
    distanceKm: 3.1,
    language: "فارسی",
    priceToman: 110000,
    rating: 4.7,
    reviewsCount: 188,
    difficulty: "medium",
    isFeatured: true,
    isBestseller: false,
    image: "/images/quest-tehran-hidden.jpg",
    highlights: [
      "بازدید از عمارت مسعودیه",
      "کشف قنات قدیمی",
      "محله هرندی و بازار فرش",
      "چایخانه سنتی پایانی",
    ],
    stops: [
      {
        title: "ایستگاه ۱ — عمارت مسعودیه",
        description: "معمای اول از روی کاشی‌کاری‌های تالار آینه است.",
      },
      {
        title: "ایستگاه ۲ — بازارچه پاکه",
        description: "با مغازه‌داران قدیمی صحبت کنید تا سرنخ بعدی را بگیرید.",
      },
      {
        title: "ایستگاه ۳ — ورود قنات",
        description: "یک راز زیرزمینی منتظر رمزگشایی شماست.",
      },
    ],
    whatToBring: ["کفش راحت", "چراغ قوه", "آب"],
    tags: ["تاریخ", "ماجراجویی", "کافه"],
  },
  {
    id: "t3",
    slug: "tehran-night-escape",
    title: "فرار از شب تهران",
    city: "tehran",
    category: "escape",
    shortDescription:
      "شب‌هنگام در یکی از محله‌های مرکزی شهر گم شده‌اید. باید تا طلوع، راه خروج را پیدا کنید.",
    longDescription:
      "یک شب کامل ماجراجویی. شما و تیمتان در یک داستان تعاملی قرار می‌گیرید: ساعت شمارش معکوس دارد و تنها راه نجات، حل چند معمای پیاپی در ایستگاه‌های مختلف شهر است. نورپردازی‌های نئون و فضای شبانه، آدرنالین این کوئست را چند برابر می‌کند.",
    durationMin: 180,
    distanceKm: 2.8,
    language: "فارسی",
    priceToman: 165000,
    rating: 4.6,
    reviewsCount: 142,
    difficulty: "hard",
    isFeatured: true,
    isBestseller: false,
    image: "/images/quest-tehran-escape.jpg",
    highlights: [
      "تجربه شبانه با نورپردازی ویژه",
      "معماهای زنجیره‌ای",
      "مناسب گروه‌های دوستانه",
      "پایان حماسی در یک کافه",
    ],
    stops: [
      { title: "ایستگاه ۱ — تقاطع ولیعصر", description: "اولین سرنخ پشت یک تابلوی قدیمی." },
      { title: "ایستگاه ۲ — تئاتر شهر", description: "رمز در تابلوهای نمایش‌نامه‌ها پنهان است." },
      { title: "ایستگاه ۳ — پارک شهر شبانه", description: "آخرین معما پیش از فرار." },
    ],
    whatToBring: ["کفش ورزشی", "پاوربانک", "بارانی"],
    tags: ["آدرنالین", "گروهی", "شبانه"],
  },
  {
    id: "t4",
    slug: "tehran-date-cafe",
    title: "قرار طلایی در کافه‌های تهران",
    city: "tehran",
    category: "date",
    shortDescription:
      "یک قرار عاشقانه و متفاوت که از یک کافه شروع می‌شود و با یک غافلگیری رمانتیک تمام می‌شود.",
    longDescription:
      "این کوئست مخصوص زوج‌ها طراحی شده است. شما سه کافه دنج را در طول مسیر تجربه می‌کنید و در هر کدام یک معمای کوچک رمانتیک را حل می‌کنید که بخشی از یک پیام عاشقانه را آشکار می‌سازد. پایان داستان، در یک تراس با چشم‌انداز شهر رقم می‌خورد.",
    durationMin: 150,
    distanceKm: 1.9,
    language: "فارسی",
    priceToman: 140000,
    rating: 4.9,
    reviewsCount: 276,
    difficulty: "easy",
    isFeatured: true,
    isBestseller: true,
    image: "/images/quest-tehran-date.jpg",
    highlights: [
      "سه کافه منتخب",
      "نوشیدنی رایگان در ایستگاه اول",
      "پیام نهایی رمانتیک",
      "عکس یادگاری حرفه‌ای",
    ],
    stops: [
      { title: "کافه ۱ — شروع داستان", description: "اولین سرنخ با چای سرو می‌شود." },
      { title: "کافه ۲ — در میانه راه", description: "معمای دوم در یک منوی پنهان." },
      { title: "تراس پایانی", description: "جایی که پیام کامل آشکار می‌شود." },
    ],
    whatToBring: ["لباس راحت و گرم", "موبایل شارژ شده"],
    tags: ["رمانتیک", "زوج‌ها", "کافه"],
  },
  {
    id: "t5",
    slug: "tehran-cafe-crawl",
    title: "هفت کافه، هفت داستان",
    city: "tehran",
    category: "cafe",
    shortDescription:
      "از کافه‌های قدیمی تا تخصصی؛ یک روز کامل با چشیدن قهوه و کشف داستان هر کافه.",
    longDescription:
      "تهران پایتخت کافه‌های ایران است. در این کوئست، هفت کافه با هویت متفاوت را تجربه می‌کنید — از یک قهوه‌خانه قدیمی فرشته تا یک اسپشیالتی‌کافی مدرن. در هر کافه، داستان موسس و راز ترکیب قهوه‌اش را کشف می‌کنید.",
    durationMin: 240,
    distanceKm: 4.2,
    language: "فارسی / انگلیسی",
    priceToman: 120000,
    rating: 4.5,
    reviewsCount: 98,
    difficulty: "easy",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-tehran-cafe.jpg",
    highlights: [
      "هفت کافه با سبک متفاوت",
      "تست رایگان قهوه",
      "داستان موسسان کافه‌ها",
      "کارت جمع‌آوری مهر کافه",
    ],
    stops: [
      { title: "کافه ۱ — قدیمی فرشته", description: "داستان قهوه‌خانه‌ای که ۳۰ سال است پابرجاست." },
      { title: "کافه ۴ — اسپشیالتی", description: "روش دم‌آوری سرد را بیاموزید." },
      { title: "کافه ۷ — تراس شهر", description: "جای پایانی برای عکس یادگاری." },
    ],
    whatToBring: ["اشتهای قهوه", "کفش راحت"],
    tags: ["کافه", "غذایی", "اجتماعی"],
  },
  {
    id: "t6",
    slug: "golestan-palace-mystery",
    title: "پرونده گمشده کاخ گلستان",
    city: "tehran",
    category: "mystery",
    shortDescription:
      "یک سند تاریخی گم‌شده از کاخ گلستان؛ شما کارآگاهی که باید قاتل یا سارق را بیابید.",
    longDescription:
      "در سال ۱۲۸۵ خورشیدی، یک سند محرمانه از تالار سلام کاخ گلستان ناپدید شد. شما در نقش یک کارآگاه خصوصی استخدام می‌شوید تا با مرور سرنخ‌ها در تالار آینه، باغ شاهزاده و عمارت بادگیر، مجرم را شناسایی کنید.",
    durationMin: 165,
    distanceKm: 1.6,
    language: "فارسی",
    priceToman: 155000,
    rating: 4.7,
    reviewsCount: 121,
    difficulty: "medium",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-tehran-escape.jpg",
    highlights: [
      "داستان جنایی تاریخی",
      "تالار آینه و بادگیر",
      "پایان غافلگیرکننده",
      "مناسب علاقه‌مندان به تاریخ",
    ],
    stops: [
      { title: "تالار سلام", description: "محل وقوع جرم؛ اولین سرنخ." },
      { title: "تالار آینه", description: "یک نامه پنهان پشت آینه‌ها." },
      { title: "عمارت بادگیر", description: "اعتراف نهایی." },
    ],
    whatToBring: ["دفترچه یادداشت", "قلم"],
    tags: ["کارآگاهی", "تاریخ", "هیجان"],
  },
  {
    id: "t7",
    slug: "tehran-modern-art",
    title: "هنر مدرن Tehran",
    city: "tehran",
    category: "educational",
    shortDescription:
      "از موزه هنرهای معاصر تا گالری‌های نیاوران؛ سفری در دنیای هنر معاصر ایران.",
    longDescription:
      "این کوئست آموزشی، شما را با موج هنر معاصر ایران آشنا می‌کند. در هر ایستگاه، با یک سبک هنری آشنا می‌شوید و با حل یک معمای هنری، رمز ایستگاه بعد را باز می‌کنید. برای علاقه‌مندان به هنر، یک تجربه بی‌نظیر.",
    durationMin: 135,
    distanceKm: 2.0,
    language: "فارسی / انگلیسی",
    priceToman: 130000,
    rating: 4.6,
    reviewsCount: 87,
    difficulty: "medium",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-tehran-cafe.jpg",
    highlights: [
      "موزه هنرهای معاصر",
      "گالری‌های نیاوران",
      "آشنایی با هنرمندان ایرانی",
      "کارگاه مینیاتور پایانی",
    ],
    stops: [
      { title: "موزه هنرهای معصر", description: "اولین درس درباره مکتب سقاخانه." },
      { title: "گالری فرشته", description: "معمای رنگ‌ها." },
      { title: "کارگاه مینیاتور", description: "یک خلق‌کردن کوچک." },
    ],
    whatToBring: ["دفترچه طراحی", "مداد"],
    tags: ["هنر", "آموزشی", "خانوادگی"],
  },
  {
    id: "t8",
    slug: "tehran-bazaar-treasure",
    title: "گنج بازار تهران",
    city: "tehran",
    category: "treasure",
    shortDescription:
      "یک گنج قدیمی در دل بازار بزرگ تهران پنهان است؛ نقشه و سرنخ‌ها در دست شماست.",
    longDescription:
      "بازار تهران، هزاران سرا و راسته دارد. در این کوئست، شما یک تاجر قدیمی هستید که نقشه‌ای ناقص از یک گنج خانوادگی در دست دارد. با حل معماهایی که در سراهای مختلف بازار پنهان شده، مسیر نهایی را می‌سازید.",
    durationMin: 195,
    distanceKm: 3.5,
    language: "فارسی",
    priceToman: 125000,
    rating: 4.4,
    reviewsCount: 73,
    difficulty: "medium",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-tehran-hidden.jpg",
    highlights: [
      "گشت در راسته‌های بازار",
      "سراهای تاریخی",
      "چایخانه سنتی پایانی",
      "مناسب گروه‌های دوستانه",
    ],
    stops: [
      { title: "سرای ملک", description: "اولین سرنخ در کاشی‌کاری سردر." },
      { title: "راسته قنداب", description: "رمز در وزن یک کیسه ادویه." },
      { title: "چایخانه پایانی", description: "گنج آشکار می‌شود." },
    ],
    whatToBring: ["کفش راحت", "نقدی کوچک"],
    tags: ["گنج‌یابی", "بازار", "خانوادگی"],
  },

  /* ============================= ISFAHAN ============================= */
  {
    id: "i1",
    slug: "naqshe-jahan-quest",
    title: "اسرار میدان نقش جهان",
    city: "isfahan",
    category: "sightseeing",
    shortDescription:
      "میدان نقش جهان را به‌عنوان یک کاشف تجربه کنید؛ از علی‌قاپو تا شیخ لطف‌الله.",
    longDescription:
      "میدان نقش جهان، یکی از بزرگ‌ترین میدان‌های تاریخی جهان، بستر این کوئست است. شما در نقش یک مهندس صفوی قرار می‌گیرید که باید هندسه پنهان میدان را رمزگشایی کند و داستان معماران آن را کشف کند.",
    durationMin: 150,
    distanceKm: 2.6,
    language: "فارسی / انگلیسی",
    priceToman: 105000,
    rating: 4.9,
    reviewsCount: 421,
    difficulty: "easy",
    isFeatured: true,
    isBestseller: true,
    image: "/images/isfahan.jpg",
    highlights: [
      "کاخ علی‌قاپو و تالار موسیقی",
      "مسجد شیخ لطف‌الله",
      "منظره میدان از بالا",
      "کافه سنتی پایانی",
    ],
    stops: [
      { title: "ایستگاه ۱ — دروازه علی‌قاپو", description: "هندسه پنهان طاق‌ها." },
      { title: "ایستگاه ۲ — گنبد شیخ لطف‌الله", description: "معمای کاشی‌های فیروزه‌ای." },
      { title: "ایستگاه ۳ — بازار قیصریه", description: "سرنخ نهایی در یک کارگاه سنتی." },
    ],
    whatToBring: ["کفش راحت", "آب", "کلاه"],
    tags: ["تاریخ", "خانوادگی", "عکاسی"],
  },
  {
    id: "i2",
    slug: "si-o-se-pol-date",
    title: "شب‌های سی‌وسه‌پل",
    city: "isfahan",
    category: "date",
    shortDescription:
      "یک قرار رمانتیک در دل تاریخ؛ از غروب تا شب، در کنار زاینده‌رود.",
    longDescription:
      "سی‌وسه‌پل در غروب، یکی از رمانتیک‌ترین منظره‌های ایران است. این کوئست، یک قرار دو نفره را در سه پرده طراحی می‌کند: نورِ غروب، آوای زیر پل، و ستارگان شب. هر پرده با یک سرنخ عاشقانه گره می‌خورد.",
    durationMin: 120,
    distanceKm: 1.2,
    language: "فارسی",
    priceToman: 150000,
    rating: 4.9,
    reviewsCount: 305,
    difficulty: "easy",
    isFeatured: true,
    isBestseller: true,
    image: "/images/quest-isfahan-date.jpg",
    highlights: [
      "غروب بر روی پل",
      "آوای سنتی زیر پل",
      "کافه روباز کنار رود",
      "پیام نهایی عاشقانه",
    ],
    stops: [
      { title: "پرده ۱ — غروب", description: "اولین سرنخ در سایه طاق‌ها." },
      { title: "پرده ۲ — آوای شب", description: "یک نقاشی پنهان روی سنگ." },
      { title: "پرده ۳ — ستارگان", description: "پیام کامل در نور ماه." },
    ],
    whatToBring: ["لباس گرم", "موزیک پلیر"],
    tags: ["رمانتیک", "زوج‌ها", "شبانه"],
  },
  {
    id: "i3",
    slug: "isfahan-murder-mystery",
    title: "قاتل کاخ چهل‌ستون",
    city: "isfahan",
    category: "mystery",
    shortDescription:
      "یک درباری صفوی به‌طرز مرموزی کشته شده است؛ شما کارآگاه ویژه شاه هستید.",
    longDescription:
      "در دوره شاه عباس، یکی از درباریان بلندپایه در کاخ چهل‌ستون به قتل رسیده است. شما در نقش کارآگاه ویژه شاه، باید با بازجویی از شخصیت‌ها و کشف سرنخ‌ها در تالار آینه و باغ، قاتل را تا پایان روز معرفی کنید.",
    durationMin: 175,
    distanceKm: 1.8,
    language: "فارسی",
    priceToman: 160000,
    rating: 4.7,
    reviewsCount: 156,
    difficulty: "medium",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-isfahan-mystery.jpg",
    highlights: [
      "داستان جنایی دوره صفوی",
      "شخصیت‌های تعاملی",
      "تالار آینه و نقاشی‌ها",
      "پایان غافلگیرکننده",
    ],
    stops: [
      { title: "تالار آینه", description: "محل یافتن جسد؛ اولین شاهد." },
      { title: "باغ چهل‌ستون", description: "یک نامه پنهان در حوض." },
      { title: "اتاق پذیرایی", description: "اعتراف نهایی." },
    ],
    whatToBring: ["دفترچه", "قلم", "کفش راحت"],
    tags: ["کارآگاهی", "تاریخ", "هیجان"],
  },
  {
    id: "i4",
    slug: "isfahan-bazaar-treasure",
    title: "گنج بازار قیصریه",
    city: "isfahan",
    category: "treasure",
    shortDescription:
      "یک گنج صفوی در دل بازار تاریخی اصفهان؛ سرنخ‌ها در کاشی‌ها و کارگاه‌ها پنهان‌اند.",
    longDescription:
      "بازار قیصریه، یکی از قدیمی‌ترین بازارهای سرپوشیده ایران، میزبان این شکار گنج است. شما در نقش یک شاگرد نقاش قرن یازدهم هستید که استادش گنجی را پنهان کرده و تنها با حل معماهای هنری می‌توانید آن را بیابید.",
    durationMin: 180,
    distanceKm: 2.3,
    language: "فارسی",
    priceToman: 135000,
    rating: 4.6,
    reviewsCount: 109,
    difficulty: "medium",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-isfahan-treasure.jpg",
    highlights: [
      "کارگاه‌های سنتی مینیاتور",
      "راسته‌های بازار",
      "چایخانه‌های قدیمی",
      "جایزه نمادین پایان",
    ],
    stops: [
      { title: "کارگاه مینیاتور", description: "اولین سرنخ در یک رنگ خاص." },
      { title: "راسته کاشی‌فروشان", description: "رمز در نقش کاشی." },
      { title: "چایخانه قهوه‌خانه", description: "گنج آشکار می‌شود." },
    ],
    whatToBring: ["کفش راحت", "نقدی"],
    tags: ["گنج‌یابی", "هنر", "خانوادگی"],
  },
  {
    id: "i5",
    slug: "isfahan-jolfa-hidden",
    title: "جواهرات پنهان محله جلفا",
    city: "isfahan",
    category: "hidden",
    shortDescription:
      "محله ارامنه اصفهان را از نزدیک بشناسید؛ از کلیسای وانک تا کافه‌های دنج.",
    longDescription:
      "محله جلفا، قلب فرهنگ ارامنه اصفهان، سرشار از جواهرات پنهان است. این کوئست شما را به کوچه‌های رنگی، کلیسای وانک و کارگاه‌های هنری می‌برد. داستان یک خانواده ارمنی قرن بیستم، روح این ماجراجویی است.",
    durationMin: 140,
    distanceKm: 2.1,
    language: "فارسی / انگلیسی",
    priceToman: 115000,
    rating: 4.8,
    reviewsCount: 178,
    difficulty: "easy",
    isFeatured: true,
    isBestseller: false,
    image: "/images/quest-isfahan-hidden.jpg",
    highlights: [
      "کلیسای وانک",
      "کافه‌های دنج جلفا",
      "گالری‌های هنری",
      "داستان خانواده ارمنی",
    ],
    stops: [
      { title: "کلیسای وانک", description: "اولین سرنخ در موزه." },
      { title: "کوچه‌های رنگی", description: "معمای یک نقاشی دیواری." },
      { title: "کافه پایانی", description: "داستان کامل در یک نامه." },
    ],
    whatToBring: ["کفش راحت", "کلاه"],
    tags: ["فرهنگ", "کافه", "هنر"],
  },
  {
    id: "i6",
    slug: "isfahan-pub-cafe",
    title: "کافه‌های باغ‌شهر اصفهان",
    city: "isfahan",
    category: "cafe",
    shortDescription:
      "از کافه‌های باغ‌محور تا چایخانه‌های سنتی؛ یک روز کامل با طعم اصفهان.",
    longDescription:
      "اصفهان، شهر چایخانه‌های سنتی و کافه‌های باغ‌محور است. این کوئست، شش مکان با هویت متفاوت را پشت سر می‌گذارد — از یک چایخانه قدیمی کنار زاینده‌رود تا یک کافه باغ مدرن در جلفا.",
    durationMin: 210,
    distanceKm: 3.4,
    language: "فارسی",
    priceToman: 130000,
    rating: 4.5,
    reviewsCount: 91,
    difficulty: "easy",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-isfahan-hidden.jpg",
    highlights: [
      "شش مکان با هویت متفاوت",
      "تست چای و قهوه محلی",
      "میان‌وعده سنتی",
      "کارت جمع‌آوری مهر",
    ],
    stops: [
      { title: "چایخانه کنار رود", description: "شروع با یک چای سنتی." },
      { title: "کافه باغ جلفا", description: "داستان صاحب کافه." },
      { title: "کافه پایانی", description: "تست شیرینی اصفهانی." },
    ],
    whatToBring: ["اشتهای خوب", "کفش راحت"],
    tags: ["کافه", "غذایی", "اجتماعی"],
  },
  {
    id: "i7",
    slug: "isfahan-escape-night",
    title: "فرار در شب اصفهان",
    city: "isfahan",
    category: "escape",
    shortDescription:
      "یک شب پُر آدرنالین در شهر تاریخی؛ معماهای زنجیره‌ای تا پل خواجو.",
    longDescription:
      "نسخه اصفهانی فرار شبانه. شما در یک داستان تعاملی گیر افتاده‌اید و باید با حل معماهایی که در پل خواجو، چهل‌ستون و محله‌های اطراف پنهان شده، پیش از پایان شب رهایی یابید.",
    durationMin: 195,
    distanceKm: 3.0,
    language: "فارسی",
    priceToman: 170000,
    rating: 4.6,
    reviewsCount: 84,
    difficulty: "hard",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-isfahan-mystery.jpg",
    highlights: [
      "تجربه شبانه",
      "پل خواجو و چهل‌ستون",
      "معماهای پیاپی",
      "پایان حماسی",
    ],
    stops: [
      { title: "ایستگاه ۱ — چهل‌ستون", description: "اولین معما در تالار آینه." },
      { title: "ایستگاه ۲ — خیابان چهارباغ", description: "سرنخ در یک کاشی." },
      { title: "ایستگاه ۳ — پل خواجو", description: "آخرین راز پیش از فرار." },
    ],
    whatToBring: ["کفش ورزشی", "چراغ قوه", "بارانی"],
    tags: ["آدرنالین", "گروهی", "شبانه"],
  },
  {
    id: "i8",
    slug: "isfahan-history-educational",
    title: "درس‌های تاریخ اصفهان",
    city: "isfahan",
    category: "educational",
    shortDescription:
      "از مسجد جامع عباسی تا منارجنبان؛ یک سفر آموزشی در تاریخ معماری ایران.",
    longDescription:
      "این کوئست برای دانش‌آموزان و علاقه‌مندان به تاریخ طراحی شده است. در هر ایستگاه با یک دوره تاریخی و سبک معماری آن آشنا می‌شوید: از سلجوقیان تا صفویه. معماها، آموخته‌ها را در ذهن می‌نشینند.",
    durationMin: 165,
    distanceKm: 2.7,
    language: "فارسی / انگلیسی",
    priceToman: 125000,
    rating: 4.7,
    reviewsCount: 112,
    difficulty: "medium",
    isFeatured: false,
    isBestseller: false,
    image: "/images/quest-isfahan-educational.jpg",
    highlights: [
      "مسجد جامع عباسی",
      "منارجنبان",
      "آموزش تعاملی تاریخ",
      "گواهی پایان دوره",
    ],
    stops: [
      { title: "مسجد جامع عباسی", description: "اولین درس معماری سلجوقی." },
      { title: "مدرسه چهارباغ", description: "معمای یک کاشی‌کاری." },
      { title: "منارجنبان", description: "پایان با یک آزمایش فیزیک." },
    ],
    whatToBring: ["دفترچه", "قلم", "کفه راحت"],
    tags: ["آموزشی", "تاریخ", "خانوادگی"],
  },
];

export const questById = (id: string): Quest | undefined =>
  QUESTS.find((q) => q.id === id);
export const questBySlug = (slug: string): Quest | undefined =>
  QUESTS.find((q) => q.slug === slug);
export const questsByCity = (city: CityId): Quest[] =>
  QUESTS.filter((q) => q.city === city);
export const featuredQuests = (): Quest[] => QUESTS.filter((q) => q.isFeatured);
export const bestsellers = (): Quest[] => QUESTS.filter((q) => q.isBestseller);
export const questsByCategory = (cat: QuestCategory): Quest[] =>
  QUESTS.filter((q) => q.category === cat);

/* ------------------------------------------------------------------ */
/* Static reviews (seed)                                               */
/* ------------------------------------------------------------------ */
export const STATIC_REVIEWS: Review[] = [
  { id: "r1", questId: "t1", playerName: "نگار محمدی", rating: 5, comment: "تجربه فوق‌العاده‌ای داشتیم! بچه‌ها عاشق برج آزادی و معماها شدند. حتماً تکرار می‌کنیم.", date: "۱۴۰۳/۰۵/۱۲" },
  { id: "r2", questId: "t1", playerName: "علی رضایی", rating: 5, comment: "بهترین راه برای کشف دوباره تهران. راهنماها دقیق و داستان جذاب بود.", date: "۱۴۰۳/۰۴/۲۸" },
  { id: "r3", questId: "t4", playerName: "سارا کاظمی", rating: 5, comment: "برای سالگرد ازدواجمان این قرار را انتخاب کردیم و عاشقش شدیم. غافلگیری پایانی بی‌نظیر بود.", date: "۱۴۰۳/۰۶/۰۱" },
  { id: "r4", questId: "i1", playerName: "محمد حسینی", rating: 5, comment: "اصفهان را به‌کلی متفاوت دیدیم. توصیه می‌کنم حتماً در سفر به اصفهان امتحان کنید.", date: "۱۴۰۳/۰۵/۲۰" },
  { id: "r5", questId: "i1", playerName: "مریم اکبری", rating: 4, comment: "خیلی خوب بود، فقط در روزهای شلوغ کمی کند پیش می‌رفت.", date: "۱۴۰۳/۰۴/۱۵" },
  { id: "r6", questId: "i2", playerName: "رضا صادقی", rating: 5, comment: "غروب روی سی‌وسه‌پل با این داستان، به‌یادماندنی شد.", date: "۱۴۰۳/۰۶/۱۰" },
  { id: "r7", questId: "i3", playerName: "پریسا نوری", rating: 5, comment: "داستان قتل بسیار هوشمندانه بود. تا آخر نمی‌دانستیم قاتل کیست!", date: "۱۴۰۳/۰۵/۰۵" },
  { id: "r8", questId: "t3", playerName: "امیر تهرانی", rating: 4, comment: "آدرنالین بالایی داشت! فقط کمی طولانی بود.", date: "۱۴۰۳/۰۳/۲۲" },
];

export const reviewsForQuest = (questId: string): Review[] =>
  STATIC_REVIEWS.filter((r) => r.questId === questId);

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */
export const PLATFORM_STATS = {
  cities: 2,
  quests: QUESTS.length,
  players: 12450,
  reviews: 4820,
  averageRating: 4.7,
};

/* ------------------------------------------------------------------ */
/* Leaderboard (static seed)                                           */
/* ------------------------------------------------------------------ */
export const STATIC_LEADERBOARD = [
  { rank: 1, playerName: "نگار کاشف", city: "تهران", questsCompleted: 14, totalPoints: 4200 },
  { rank: 2, playerName: "محمد ماجراجو", city: "اصفهان", questsCompleted: 12, totalPoints: 3850 },
  { rank: 3, playerName: "سارا گردشگر", city: "تهران", questsCompleted: 11, totalPoints: 3500 },
  { rank: 4, playerName: "علی کارآگاه", city: "اصفهان", questsCompleted: 10, totalPoints: 3200 },
  { rank: 5, playerName: "پریسا رازجو", city: "تهران", questsCompleted: 9, totalPoints: 2900 },
  { rank: 6, playerName: "حسین کاوش", city: "اصفهان", questsCompleted: 8, totalPoints: 2600 },
  { rank: 7, playerName: "زهرا اکتشاف", city: "تهران", questsCompleted: 7, totalPoints: 2300 },
  { rank: 8, playerName: "رضا ماجراجو", city: "اصفهان", questsCompleted: 6, totalPoints: 2000 },
];

/* ------------------------------------------------------------------ */
/* How it works steps                                                  */
/* ------------------------------------------------------------------ */
export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "کوئست را انتخاب کنید",
    description:
      "از میان ده‌ها ماموریت در تهران و اصفهان، یکی را بر اساس علاقه و گروه خود انتخاب کنید.",
    emoji: "🎯",
  },
  {
    step: 2,
    title: "رزرو و دریافت دسترسی",
    description:
      "تاریخ و تعداد نفرات را وارد کنید، رزرو کنید و لینک دسترسی ماموریت را روی موبایل خود دریافت کنید.",
    emoji: "📲",
  },
  {
    step: 3,
    title: "به میدان بیایید و بازی کنید",
    description:
      "به نقطه شروع بروید، داستان را دنبال کنید و با حل معماها، شهر را کشف کنید.",
    emoji: "🚶",
  },
  {
    step: 4,
    title: "گواهی و امتیاز بگیرید",
    description:
      "با تکمیل ماموریت، امتیاز جمع کنید، در جدول رده‌بندی بالا بروید و گواهی پایان بگیرید.",
    emoji: "🏆",
  },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */
export const FAQS = [
  {
    q: "کوئستو چیست و چگونه کار می‌کند؟",
    a: "کوئستو یک پلتفرم بازی کاوش شهری است. شما یک ماموریت تعاملی را روی موبایل خود دنبال می‌کنید و با رفتن به مکان‌های واقعی و حل معماها، شهر را کشف می‌کنید. نیازی به راهنمای انسانی نیست؛ همه چیز از طریق اپ در دسترس شماست.",
  },
  {
    q: "برای بازی به چند نفر نیاز داریم؟",
    a: "بیشتر کوئست‌ها برای ۱ تا ۶ نفر طراحی شده‌اند. می‌توانید به‌تنهایی، با شریک عاطفی یا با گروه دوستان بازی کنید. برای کوئست‌های گروهی، توصیه می‌کنیم حداقل ۲ نفر باشید تا لذت بیشتری ببرید.",
  },
  {
    q: "چه مدت زمانی برای هر کوئست لازم است؟",
    a: "بسته به نوع کوئست، بین ۱.۵ تا ۴ ساعت طول می‌کشد. زمان دقیق در صفحه هر ماموریت ذکر شده است. سرعت شما بستگی به خودتان دارد؛ عجله‌ای در کار نیست.",
  },
  {
    q: "آیا نیاز به اینترنت داریم؟",
    a: "بله، برای شروع و دریافت دسترسی به کوئست به اینترنت نیاز دارید. اما پس از بارگذاری، بیشتر محتوا به‌صورت آفلاین قابل استفاده است. توصیه می‌کنیم موبایل خود را کاملاً شارژ کنید.",
  },
  {
    q: "اگر هوا بد باشد چه کنیم؟",
    a: "می‌توانید تاریخ بازی را تا ۲۴ ساعت قبل، بدون هزینه اضافی تغییر دهید. برای روزهای بارانی، کوئست‌های کافه‌محور و سرپوشیده را پیشنهاد می‌کنیم.",
  },
  {
    q: "بچه‌ها می‌توانند شرکت کنند؟",
    a: "بله! بیشتر کوئست‌های گردشگری و آموزشی برای خانواده‌ها مناسب هستند. در صفحه هر ماموریت، سطح مناسب بودن برای کودکان ذکر شده است. کودکان زیر ۱۲ سال رایگان هستند.",
  },
  {
    q: "نحوه پرداخت چگونه است؟",
    a: "پرداخت به‌صورت آنلاین و به تومان انجام می‌شود. پس از تکمیل رزرو، بلافاصله لینک دسترسی برای شما ارسال می‌شود. همه قیمت‌ها به‌ازای هر نفر است.",
  },
  {
    q: "آیا می‌توانم رزرو را لغو کنم؟",
    a: "تا ۴۸ ساعت قبل از زمان بازی، ۱۰۰٪ مبلغ بازگردانده می‌شود. بین ۴۸ تا ۲۴ ساعت، ۵۰٪ بازگردانده می‌شود و کمتر از ۲۴ ساعت، قابل بازگشت نیست.",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */
export const TESTIMONIALS = [
  {
    name: "نگار محمدی",
    role: "بلاگر سفر — تهران",
    avatar: "ن",
    rating: 5,
    text: "کوئستو راحتیِ کشف شهر را تغییر داد. با دوستانم هر هفته یک ماموریت جدید می‌رویم و هر بار تهران را متفاوت می‌بینیم.",
  },
  {
    name: "محمد حسینی",
    role: "مهندس نرم‌افزار — اصفهان",
    avatar: "م",
    rating: 5,
    text: "به‌عنوان یک اصفهانی، فکر نمی‌کردم باز هم چیز تازه‌ای در شهر پیدا کنم. اما کوئستو من به خیلی جاهای ناشناخته برد.",
  },
  {
    name: "سارا کاظمی",
    role: "معلم — تهران",
    avatar: "س",
    rating: 5,
    text: "با کلاس درسم یک کوئست آموزشی رفتیم و بچه‌ها تاریخ را به‌صورت زنده یاد گرفتند. بهترین روز مدرسه بود.",
  },
  {
    name: "علی رضایی",
    role: "دانشجو — اصفهان",
    avatar: "ع",
    rating: 4,
    text: "قیمت‌ها منصفانه است و تجربه بی‌نظیر. معمای قتل کاخ چهل‌ستون هنوز هم در ذهنم هست.",
  },
  {
    name: "پریسا نوری",
    role: "طراح — تهران",
    avatar: "پ",
    rating: 5,
    text: "قرار عاشقانه‌ای که با همسرم در کوئستوی کافه‌ها داشتیم، بهترین قرار سال بود. غافلگیری پایانی عالی بود.",
  },
  {
    name: "حسین کاوش",
    role: "پزشک — اصفهان",
    avatar: "ح",
    rating: 5,
    text: "گروه دوستانم و من عاشق ماجراجویی‌های شبانه‌ای شدیم. آدرنالین بالایی داشت و خیلی خوش گذشت.",
  },
];
