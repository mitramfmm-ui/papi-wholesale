import { useCallback, useState } from "react";
import type { Product } from "./data";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { JoinForm, type JoinRequest } from "./components/JoinForm";
import { PriceList } from "./components/PriceList";
import { Benefits, BrandStrip, Faq, Footer, Steps, Tiers } from "./components/Sections";
import { Toast, useToast } from "./components/Toast";

/**
 * Where the join form goes. Replace the body with a real request, e.g.
 *   const res = await fetch("/api/wholesale-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
 *   if (!res.ok) throw new Error("failed");
 */
async function sendJoinRequest(data: JoinRequest) {
  console.info("wholesale request", data);
  await new Promise((r) => setTimeout(r, 600));
}

export default function App() {
  const [quote, setQuote] = useState<ReadonlySet<string>>(new Set());
  const toast = useToast();

  const toggleQuote = useCallback(
    (p: Product) => {
      setQuote((prev) => {
        const next = new Set(prev);
        if (next.has(p.id)) next.delete(p.id);
        else next.add(p.id);
        return next;
      });
      toast.show(quote.has(p.id) ? `«${p.name}» از پیش‌فاکتور حذف شد` : `«${p.name}» به پیش‌فاکتور اضافه شد`);
    },
    [quote, toast],
  );

  const handleJoin = useCallback(
    async (data: JoinRequest) => {
      await sendJoinRequest(data);
      toast.show("درخواست همکاری ارسال شد");
    },
    [toast],
  );

  return (
    <>
      <a className="skip-link" href="#main">
        پرش به محتوای اصلی
      </a>
      <Header quoteCount={quote.size} />
      <main id="main">
        <Hero />
        <BrandStrip />
        <Benefits />
        <Tiers />
        <PriceList quote={quote} onToggleQuote={toggleQuote} />
        <Steps />
        <JoinForm onSubmit={handleJoin} />
        <Faq />
      </main>
      <Footer />
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
