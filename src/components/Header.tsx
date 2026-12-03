import { useEffect, useState } from "react";
import { SALES_PHONE } from "../data";
import { faNumber } from "../format";
import { Icon } from "./Icon";

const links = [
  { href: "#price-list", label: "لیست قیمت" },
  { href: "#tiers", label: "سطوح همکاری" },
  { href: "#how", label: "مراحل خرید" },
  { href: "#faq", label: "پرسش‌ها" },
];

/** id of the section currently in the middle of the viewport */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = links.map((l) => l.href.slice(1));

type Props = { quoteCount: number };

export function Header({ quoteCount }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  // replay the "bump" animation whenever the count changes
  const [bump, setBump] = useState(false);
  useEffect(() => {
    if (quoteCount === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 400);
    return () => clearTimeout(t);
  }, [quoteCount]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <span>فروش عمده فقط به کسب‌وکارهای دارای مجوز · قیمت‌ها هر هفته به‌روز می‌شوند</span>
          <a href={`tel:${SALES_PHONE.tel}`}>کارشناس فروش: {SALES_PHONE.display}</a>
        </div>
      </div>

      <header className="header">
        <div className="container header__inner">
          <a href="#" className="logo" aria-label="پاپی، عمده‌فروشی">
            <span className="logo__mark">
              <Icon name="paw" />
            </span>
            پاپی <span className="logo__tag">عمده‌فروشی</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name="menu" />
            <span className="sr-only">منو</span>
          </button>

          <nav id="main-nav" className={`nav${menuOpen ? " is-open" : ""}`} aria-label="منوی عمده‌فروشی">
            <a href="/">فروشگاه اصلی</a>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href.slice(1) ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a href="#price-list" className={`quote-btn${bump ? " bump" : ""}`}>
              <Icon name="doc" />
              پیش‌فاکتور{" "}
              <span className="quote-btn__count" aria-live="polite">
                {faNumber(quoteCount)}
                <span className="sr-only"> کالا</span>
              </span>
            </a>
            <a href="#join" className="btn btn--primary btn--sm">
              درخواست همکاری
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
