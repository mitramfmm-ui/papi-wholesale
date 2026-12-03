import { Icon } from "./Icon";
import { Pallet3D } from "./Pallet3D";

const stats = [
  { label: "همکار فعال", value: "+۱٬۲۰۰" },
  { label: "برند", value: "۴۲" },
  { label: "ارسال به", value: "۳۱ استان" },
];

export function Hero() {
  return (
    <section className="container hero">
      <div className="hero__text">
        <span className="pill">
          <span className="pill__dot" />
          ویژه‌ی پت‌شاپ‌ها، کلینیک‌ها و پناهگاه‌ها
        </span>
        <h1>
          خرید عمده،
          <br />
          مستقیم از <span className="accent">انبار پاپی</span>
        </h1>
        <p className="lead">
          بیش از ۴۰ برند ایرانی و خارجی با قیمت همکار، تخفیف پلکانی تا ۱۸٪ و ارسال بار به سراسر
          کشور. فقط کافی است یک بار ثبت‌نام کنید.
        </p>
        <div className="hero__ctas">
          <a href="#join" className="btn btn--primary">
            ثبت‌نام همکار
          </a>
          <a href="#price-list" className="btn btn--outline">
            <Icon name="download" />
            دانلود لیست قیمت
          </a>
        </div>
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Pallet3D />
    </section>
  );
}
