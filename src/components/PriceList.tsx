import { useDeferredValue, useMemo, useState } from "react";
import {
  categories,
  PRICE_LIST_UPDATED,
  products,
  TOTAL_PRODUCTS,
  type CategoryId,
  type Product,
  type Stock,
} from "../data";
import { faNumber, faPercentOff, normalizeSearch } from "../format";
import { Icon } from "./Icon";

const stockLabel: Record<Stock, string> = { ok: "موجود", low: "رو به اتمام", pre: "پیش‌سفارش" };

// searchable text of each product, computed once
const searchIndex = new Map(
  products.map((p) => [p.id, normalizeSearch(`${p.name} ${p.pack} ${categories.find((c) => c.id === p.category)?.label ?? ""}`)]),
);

type Props = {
  quote: ReadonlySet<string>;
  onToggleQuote: (product: Product) => void;
};

export function PriceList({ quote, onToggleQuote }: Props) {
  const [category, setCategory] = useState<CategoryId>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(() => {
    const q = normalizeSearch(deferredQuery);
    return products.filter(
      (p) => (category === "all" || p.category === category) && (!q || searchIndex.get(p.id)?.includes(q)),
    );
  }, [category, deferredQuery]);

  return (
    <section id="price-list" className="container section" aria-labelledby="pl-title">
      <div className="section__head section__head--row">
        <div>
          <span className="eyebrow">به‌روزشده: {PRICE_LIST_UPDATED}</span>
          <h2 id="pl-title">لیست قیمت همکاران</h2>
        </div>
        <div className="pl-tools">
          <div className="search">
            <label htmlFor="pl-search" className="sr-only">
              جستجو در لیست قیمت
            </label>
            <input
              id="pl-search"
              type="search"
              placeholder="جستجوی کالا یا برند…"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Icon name="search" />
          </div>
          <a href="#" className="btn btn--dark btn--sm" download>
            <Icon name="download" />
            دانلود PDF
          </a>
        </div>
      </div>

      <div className="chips" role="group" aria-label="دسته‌ی کالا">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`chip${category === c.id ? " is-active" : ""}`}
            aria-pressed={category === c.id}
            onClick={() => setCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="table-card card">
        <table className="price-table">
          <thead>
            <tr>
              <th scope="col">کالا</th>
              <th scope="col">بسته‌بندی</th>
              <th scope="col">حداقل سفارش</th>
              <th scope="col">قیمت مصرف‌کننده</th>
              <th scope="col">قیمت همکار (تومان)</th>
              <th scope="col">موجودی</th>
              <th scope="col">
                <span className="sr-only">افزودن</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => {
              const inQuote = quote.has(p.id);
              const categoryLabel = categories.find((c) => c.id === p.category)?.label;
              return (
                <tr key={p.id}>
                  <td data-label="کالا">
                    <div className="product">
                      {p.image ? (
                        <img className="thumb" src={p.image} alt="" loading="lazy" />
                      ) : (
                        <span className={`thumb thumb--${p.tile ?? "red"}`}>
                          <Icon name="paw" />
                        </span>
                      )}
                      <div>
                        <strong>{p.name}</strong>
                        <small>{categoryLabel}</small>
                      </div>
                    </div>
                  </td>
                  <td data-label="بسته‌بندی">{p.pack}</td>
                  <td data-label="حداقل سفارش">{p.minOrder}</td>
                  <td data-label="قیمت مصرف‌کننده">
                    <s>{faNumber(p.retail)}</s>
                  </td>
                  <td data-label="قیمت همکار">
                    <span className="price">{faNumber(p.wholesale)}</span>
                    <span className="save">−{faPercentOff(p.retail, p.wholesale)}</span>
                  </td>
                  <td data-label="موجودی">
                    <span className={`stock stock--${p.stock}`}>{stockLabel[p.stock]}</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="add-btn"
                      aria-pressed={inQuote}
                      aria-label={`${inQuote ? "حذف" : "افزودن"} ${p.name} ${inQuote ? "از" : "به"} پیش‌فاکتور`}
                      onClick={() => onToggleQuote(p)}
                    >
                      {inQuote ? "✓ اضافه شد" : "+ پیش‌فاکتور"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {visible.length === 0 && <p className="empty">کالایی با این مشخصات پیدا نشد.</p>}

        <div className="table-foot">
          <span role="status">
            نمایش {faNumber(visible.length)} از {faNumber(TOTAL_PRODUCTS)} کالا
          </span>{" "}
          · قیمت‌ها بدون مالیات بر ارزش افزوده
          <a href="#">مشاهده لیست کامل ←</a>
        </div>
      </div>
    </section>
  );
}
