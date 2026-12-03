import { benefits, brands, faqs, MORE_BRANDS, steps, tiers } from "../data";
import { faNumber } from "../format";
import { Icon } from "./Icon";

/** Small presentational sections without state. */

export function SectionHead({
  id,
  eyebrow,
  title,
  text,
  center,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`section__head${center ? " section__head--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function BrandStrip() {
  return (
    <section className="container" aria-label="برندهای موجود">
      <div className="brands card">
        <strong>برندهای موجود در لیست عمده</strong>
        <ul className="brands__list">
          {brands.map((b) => (
            <li key={b}>{b}</li>
          ))}
          <li>
            <a href="#">و {faNumber(MORE_BRANDS)} برند دیگر ←</a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="container section" aria-labelledby="why-title">
      <SectionHead id="why-title" eyebrow="چرا همکاری با پاپی" title="هر چیزی که فروشگاهت لازم دارد، یک‌جا" />
      <div className="grid grid--4">
        {benefits.map((b) => (
          <article key={b.title} className="card benefit lift">
            <span className="icon-tile">
              <Icon name={b.icon} />
            </span>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Tiers() {
  return (
    <section id="tiers" className="container section" aria-labelledby="tiers-title">
      <SectionHead
        id="tiers-title"
        eyebrow="سطوح همکاری"
        title="هرچه بیشتر بخرید، ارزان‌تر می‌شود"
        text="سطح شما بر اساس مجموع خرید سه ماه اخیر، خودکار تعیین می‌شود."
        center
      />
      <div className="grid grid--3 tiers">
        {tiers.map((t) => (
          <article key={t.name} className={t.featured ? "tier tier--featured" : "tier card"}>
            {t.featured && <span className="tier__badge">محبوب‌ترین</span>}
            <header>
              <h3>سطح {t.name}</h3>
              <span>خرید ماهانه {t.minMonthly}</span>
            </header>
            <p className="tier__off">
              <strong>{t.discount}</strong> تخفیف روی کل فاکتور
            </p>
            <ul className="checklist">
              {t.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a href="#join" className={`btn btn--block ${t.featured ? "btn--light" : "btn--dark"}`}>
              شروع همکاری
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="how" className="container section" aria-labelledby="how-title">
      <SectionHead id="how-title" eyebrow="مراحل خرید عمده" title="از ثبت‌نام تا تحویل بار، در چهار قدم" center />
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} className={`step${i === 0 ? " step--first" : ""}`}>
            <span className="step__icon">
              <Icon name={s.icon} />
              <span className="step__num">{faNumber(i + 1)}</span>
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="container section faq" aria-labelledby="faq-title">
      <div className="faq__intro">
        <span className="eyebrow">پرسش‌های پرتکرار</span>
        <h2 id="faq-title">قبل از شروع همکاری</h2>
        <p>پاسخ سؤالتان را پیدا نکردید؟ با کارشناس فروش تماس بگیرید.</p>
      </div>
      <div className="faq__list">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="logo logo--light">
          <span className="logo__mark logo__mark--sm">
            <Icon name="paw" />
          </span>
          پاپی <small>عمده‌فروشی</small>
        </span>
        <span>تهران، خیابان نمونه، پلاک ۱۲ · انبار مرکزی: جاده مخصوص کرج</span>
        <span className="footer__copy">© ۱۴۰۵ پاپی · طراحی و توسعه: میترا</span>
      </div>
    </footer>
  );
}
