import { useRef, useState, type FormEvent } from "react";
import { businessTypes, monthlyVolumes, salesAgent } from "../data";
import { toLatinDigits } from "../format";

export type JoinRequest = {
  name: string;
  shop: string;
  type: string;
  city: string;
  mobile: string;
  volume: string;
  message: string;
};

type RequiredField = "name" | "shop" | "city" | "mobile";
type Errors = Partial<Record<RequiredField, string>>;

const cleanMobile = (v: string) => toLatinDigits(v).replace(/[\s-]/g, "");

const rules: Record<RequiredField, (v: string) => string> = {
  name: (v) => (v.trim().length >= 3 ? "" : "نام و نام خانوادگی را کامل بنویسید."),
  shop: (v) => (v.trim().length >= 2 ? "" : "نام فروشگاه یا مجموعه را وارد کنید."),
  city: (v) => (v.trim().length >= 2 ? "" : "شهر را وارد کنید."),
  mobile: (v) => (/^(\+98|0098|0)?9\d{9}$/.test(cleanMobile(v)) ? "" : "شماره موبایل معتبر نیست؛ مثلاً ۰۹۱۲۱۲۳۴۵۶۷"),
};
const requiredFields = Object.keys(rules) as RequiredField[];

const empty: JoinRequest = {
  name: "",
  shop: "",
  type: businessTypes[0] ?? "",
  city: "",
  mobile: "",
  volume: monthlyVolumes[0] ?? "",
  message: "",
};

type Props = {
  /** Send the request to your backend. Throw to show an error message. */
  onSubmit: (data: JoinRequest) => Promise<void>;
};

export function JoinForm({ onSubmit }: Props) {
  const [values, setValues] = useState<JoinRequest>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: keyof JoinRequest, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    // re-check a field live only once it has shown an error
    if (field in rules && errors[field as RequiredField]) {
      setErrors((e) => ({ ...e, [field]: rules[field as RequiredField](value) }));
    }
  };

  const validateField = (field: RequiredField) =>
    setErrors((e) => ({ ...e, [field]: rules[field](values[field]) }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    for (const f of requiredFields) next[f] = rules[f](values[f]);
    setErrors(next);

    const firstBad = requiredFields.find((f) => next[f]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await onSubmit({ ...values, mobile: cleanMobile(values.mobile) });
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const textField = (field: RequiredField, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <label htmlFor={`f-${field}`}>{label}</label>
      <input
        id={`f-${field}`}
        name={field}
        required
        value={values[field]}
        onChange={(e) => set(field, e.target.value)}
        onBlur={() => validateField(field)}
        aria-invalid={Boolean(errors[field])}
        aria-describedby={errors[field] ? `e-${field}` : undefined}
        {...props}
      />
      {errors[field] && (
        <span className="field__error" id={`e-${field}`}>
          {errors[field]}
        </span>
      )}
    </div>
  );

  return (
    <section id="join" className="container section" aria-labelledby="join-title">
      <div className="join">
        <div className="join__info">
          <span className="eyebrow eyebrow--light">درخواست همکاری</span>
          <h2 id="join-title">همکار پاپی شوید</h2>
          <p>
            فرم را پر کنید؛ کارشناس فروش ظرف یک روز کاری تماس می‌گیرد و لیست قیمت کامل را برایتان
            می‌فرستد.
          </p>
          <ul className="checklist checklist--light">
            <li>بدون هزینه‌ی عضویت</li>
            <li>پیش‌فاکتور رسمی با کد اقتصادی</li>
            <li>مشاوره‌ی چیدمان و انتخاب کالا</li>
          </ul>
          <div className="agent">
            <span className="agent__avatar" aria-hidden="true">
              {salesAgent.initials}
            </span>
            <div>
              <strong>
                {salesAgent.name} · {salesAgent.role}
              </strong>
              <span>
                <a href={`tel:${salesAgent.tel}`}>{salesAgent.phone}</a> · {salesAgent.hours}
              </span>
            </div>
          </div>
        </div>

        <form ref={formRef} className="join__form" noValidate onSubmit={handleSubmit}>
          {textField("name", "نام و نام خانوادگی", { type: "text", autoComplete: "name" })}
          {textField("shop", "نام فروشگاه یا مجموعه", { type: "text", autoComplete: "organization" })}

          <div className="field">
            <label htmlFor="f-type">نوع کسب‌وکار</label>
            <select id="f-type" name="type" value={values.type} onChange={(e) => set("type", e.target.value)}>
              {businessTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          {textField("city", "شهر", { type: "text", autoComplete: "address-level2" })}
          {textField("mobile", "شماره موبایل", {
            type: "tel",
            inputMode: "numeric",
            autoComplete: "tel",
            placeholder: "۰۹۱۲ ۰۰۰ ۰۰۰۰",
          })}

          <div className="field">
            <label htmlFor="f-volume">حجم خرید ماهانه</label>
            <select id="f-volume" name="volume" value={values.volume} onChange={(e) => set("volume", e.target.value)}>
              {monthlyVolumes.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </div>

          <div className="field field--full">
            <label htmlFor="f-message">توضیحات (اختیاری)</label>
            <textarea
              id="f-message"
              name="message"
              rows={3}
              placeholder="برندها یا کالاهایی که بیشتر لازم دارید…"
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn--primary btn--block field--full" disabled={status === "sending"}>
            {status === "sending" ? "در حال ارسال…" : "ارسال درخواست همکاری"}
          </button>

          <div className="field--full" role="status">
            {status === "sent" && (
              <p className="form-success">درخواست شما ثبت شد. کارشناس فروش ظرف یک روز کاری با شما تماس می‌گیرد.</p>
            )}
            {status === "failed" && (
              <p className="form-error">ارسال انجام نشد. لطفاً دوباره تلاش کنید یا با کارشناس فروش تماس بگیرید.</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
