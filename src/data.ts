import bedImg from "./assets/p-bed.jpg";
import ropeImg from "./assets/p-rope.webp";
import leashImg from "./assets/p-leash.webp";
import type { IconName } from "./components/Icon";

/** All page content lives here, so copy and prices can change without touching components. */

export const SALES_PHONE = { display: "۰۲۱-۰۰۰۰۰۰۰۰", tel: "02100000000" };
export const PRICE_LIST_UPDATED = "شنبه ۱۵ آذر ۱۴۰۵";
export const TOTAL_PRODUCTS = 380;

export const brands = [
  "پرسا", "شایر", "نوتری پت", "فیدار پاتیرا", "سلبن", "رویال فید", "تریکسی", "جرهای",
  "بوش", "رفلکس پلاس", "سانابل", "جوسرا", "رویال کنین", "ویسکاس", "کچت", "یوروپت",
];
export const MORE_BRANDS = 26;

export const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "tag", title: "قیمت مستقیم واردکننده", text: "بدون واسطه؛ تا ۲۲٪ زیر قیمت مصرف‌کننده، با فاکتور رسمی." },
  { icon: "card", title: "تسویه اعتباری ۳۰ روزه", text: "برای همکاران سطح ویژه، پس از سه سفارش موفق." },
  { icon: "truck", title: "ارسال به ۳۱ استان", text: "باربری و پست پیشتاز؛ تهران و کرج تحویل ۲۴ ساعته." },
  { icon: "headset", title: "کارشناس فروش اختصاصی", text: "یک نفر پاسخ‌گوی سفارش‌ها، موجودی و پیگیری‌های شما." },
];

export type Tier = { name: string; minMonthly: string; discount: string; features: string[]; featured?: boolean };
export const tiers: Tier[] = [
  {
    name: "پایه",
    minMonthly: "از ۱۰ میلیون تومان",
    discount: "۸٪",
    features: ["دسترسی به لیست قیمت عمده", "ارسال با هزینه‌ی خریدار", "پرداخت نقدی یا کارت‌به‌کارت"],
  },
  {
    name: "حرفه‌ای",
    minMonthly: "از ۵۰ میلیون تومان",
    discount: "۱۲٪",
    features: ["همه‌ی امکانات سطح پایه", "ارسال رایگان به تهران و کرج", "رزرو موجودی تا ۷ روز", "کارشناس فروش اختصاصی"],
    featured: true,
  },
  {
    name: "ویژه",
    minMonthly: "از ۱۵۰ میلیون تومان",
    discount: "۱۸٪",
    features: ["همه‌ی امکانات سطح حرفه‌ای", "تسویه اعتباری ۳۰ روزه", "ارسال رایگان به سراسر کشور", "اولویت در کالاهای جدید"],
  },
];

export const categories = [
  { id: "all", label: "همه" },
  { id: "dog", label: "غذای سگ" },
  { id: "cat", label: "غذای گربه" },
  { id: "treat", label: "تشویقی" },
  { id: "bed", label: "جای خواب" },
  { id: "toy", label: "اسباب‌بازی" },
  { id: "leash", label: "قلاده و لید" },
  { id: "care", label: "بهداشتی" },
] as const;
export type CategoryId = (typeof categories)[number]["id"];

export type Stock = "ok" | "low" | "pre";
export type Product = {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  /** a photo, or a coloured tile with the paw mark */
  image?: string;
  tile?: "red" | "olive" | "sage" | "cream" | "dark";
  pack: string;
  minOrder: string;
  /** prices in toman */
  retail: number;
  wholesale: number;
  stock: Stock;
};

export const products: Product[] = [
  { id: "dog-adult-15", name: "غذای خشک سگ بالغ پاپی، مرغ و برنج", category: "dog", tile: "red", pack: "کیسه ۱۵ کیلویی", minOrder: "۵ کیسه", retail: 3_900_000, wholesale: 3_240_000, stock: "ok" },
  { id: "cat-sterile-7", name: "غذای خشک گربه عقیم‌شده پاپی", category: "cat", tile: "olive", pack: "کیسه ۷ کیلویی", minOrder: "۵ کیسه", retail: 2_650_000, wholesale: 2_180_000, stock: "ok" },
  { id: "cat-pouch-tuna", name: "پوچ گربه پاپی، طعم ماهی تن", category: "cat", tile: "sage", pack: "کارتن ۲۴ عددی", minOrder: "۳ کارتن", retail: 1_920_000, wholesale: 1_530_000, stock: "ok" },
  { id: "dog-dental", name: "تشویقی دندانی سگ، سایز متوسط", category: "treat", tile: "cream", pack: "کارتن ۱۲ بسته", minOrder: "۲ کارتن", retail: 2_400_000, wholesale: 1_960_000, stock: "ok" },
  { id: "bed-round-m", name: "تشک پشمالوی گرد ضد اضطراب، متوسط", category: "bed", image: bedImg, pack: "کارتن ۶ عددی", minOrder: "۱ کارتن", retail: 7_440_000, wholesale: 5_880_000, stock: "low" },
  { id: "toy-rope", name: "اسباب‌بازی طنابی جونده", category: "toy", image: ropeImg, pack: "بسته ۲۰ عددی", minOrder: "۲ بسته", retail: 3_700_000, wholesale: 2_890_000, stock: "ok" },
  { id: "leash-set", name: "ست قلاده و لید ضد کشش، قابل تنظیم", category: "leash", image: leashImg, pack: "بسته ۱۰ عددی", minOrder: "۱ بسته", retail: 4_900_000, wholesale: 3_870_000, stock: "pre" },
  { id: "shampoo-flea", name: "شامپو ضد کک و کنه سگ و گربه", category: "care", tile: "dark", pack: "کارتن ۲۴ عددی", minOrder: "۱ کارتن", retail: 5_760_000, wholesale: 4_560_000, stock: "ok" },
];

export const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "doc", title: "ثبت‌نام همکار", text: "فرم را پر کنید و تصویر جواز کسب یا پروانه‌ی مطب را بفرستید." },
  { icon: "shield", title: "تأیید حساب", text: "کارشناس ما ظرف ۲۴ ساعت کاری حساب شما را فعال می‌کند." },
  { icon: "bag", title: "ثبت سفارش", text: "از لیست قیمت انتخاب کنید و پیش‌فاکتور رسمی بگیرید." },
  { icon: "truck", title: "تحویل بار", text: "ارسال با باربری یا پست، با کد رهگیری و بیمه‌ی محموله." },
];

export const businessTypes = ["پت‌شاپ", "کلینیک دامپزشکی", "پناهگاه یا پانسیون", "فروشگاه آنلاین"];
export const monthlyVolumes = ["۱۰ تا ۵۰ میلیون تومان", "۵۰ تا ۱۵۰ میلیون تومان", "بیشتر از ۱۵۰ میلیون تومان"];

export const salesAgent = { name: "مریم کاظمی", initials: "م.ک", role: "کارشناس فروش عمده", phone: "۰۹۱۲-۰۰۰-۰۰۰۰", tel: "09120000000", hours: "شنبه تا پنج‌شنبه ۹ تا ۱۸" };

export const faqs = [
  { q: "چه کسب‌وکارهایی می‌توانند خرید عمده کنند؟", a: "پت‌شاپ‌ها، کلینیک‌ها و بیمارستان‌های دامپزشکی، پناهگاه‌ها، پانسیون‌ها و فروشگاه‌های آنلاین دارای اینماد. برای ثبت‌نام، مدرک کسب‌وکار لازم است." },
  { q: "حداقل مبلغ سفارش چقدر است؟", a: "اولین سفارش از ۱۰ میلیون تومان شروع می‌شود. برای هر کالا هم حداقل تعداد سفارش در لیست قیمت مشخص شده است." },
  { q: "آیا امکان مرجوعی وجود دارد؟", a: "کالای آسیب‌دیده در حمل یا دارای ایراد تولید، تا ۷ روز پس از تحویل تعویض یا مرجوع می‌شود." },
  { q: "قیمت‌ها چقدر اعتبار دارند؟", a: "لیست قیمت هر هفته به‌روز می‌شود و پیش‌فاکتور صادرشده تا ۷۲ ساعت معتبر است." },
];
