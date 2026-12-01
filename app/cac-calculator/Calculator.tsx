"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";

const currencies = [
  { code: "USD", symbol: "$", locale: "en-US" },
  { code: "INR", symbol: "₹", locale: "en-IN" },
  { code: "EUR", symbol: "€", locale: "en-US" },
  { code: "GBP", symbol: "£", locale: "en-US" },
] as const;

/** Parse a user-typed number. Returns NaN-safe 0 for empty or invalid input. */
function num(v: string): number {
  const n = Number(v.replace(/[,\s]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

type Status = "healthy" | "tight" | "losing" | "none";

export default function Calculator() {
  const uid = useId();
  const [cur, setCur] = useState<(typeof currencies)[number]["code"]>("USD");
  const [adSpend, setAdSpend] = useState("8000");
  const [other, setOther] = useState("2000");
  const [customers, setCustomers] = useState("100");
  const [aov, setAov] = useState("80");
  const [margin, setMargin] = useState("50");
  const [orders, setOrders] = useState("3");

  const c = currencies.find((x) => x.code === cur)!;
  const nf = useMemo(
    () => new Intl.NumberFormat(c.locale, { maximumFractionDigits: 2, minimumFractionDigits: 0 }),
    [c.locale],
  );
  const money = (n: number) => `${c.symbol}${nf.format(Math.round(n * 100) / 100)}`;

  const r = useMemo(() => {
    const spend = num(adSpend) + num(other);
    const cust = num(customers);
    const price = num(aov);
    const gm = Math.min(num(margin), 100) / 100;
    const ord = num(orders);
    const cac = cust > 0 && spend > 0 ? spend / cust : null;
    const firstBE = price > 0 && gm > 0 ? price * gm : null;
    const repeatBE = firstBE !== null && ord > 1 ? firstBE * ord : null;

    let status: Status = "none";
    let verdict = "Enter your spend, new customers, order value and margin to see your verdict.";
    if (cac !== null && firstBE !== null) {
      if (cac <= firstBE * 0.85) {
        status = "healthy";
        verdict = `Healthy. Your first order pays back the full cost of acquiring the customer, with about ${money(firstBE - cac)} of gross profit left over per customer.`;
      } else if (cac <= firstBE) {
        status = "tight";
        verdict = `Tight. You recover your CAC on the first order, but only just (${money(firstBE - cac)} per customer to spare). A small rise in CPMs or a dip in conversion could push you under.`;
      } else if (repeatBE !== null && cac <= repeatBE) {
        status = "tight";
        verdict = `Tight. You lose ${money(cac - firstBE)} per customer on the first order and only get into profit if customers really do buy ${nf.format(ord)} times. Cash flow needs to cover that gap.`;
      } else {
        status = "losing";
        verdict =
          repeatBE !== null
            ? `Losing money. Even with ${nf.format(ord)} orders per customer, your break-even CAC (${money(repeatBE)}) is below your CAC. Lower the CAC or raise margin and order value.`
            : `Losing money on the first order: you pay ${money(cac - firstBE)} more to win a customer than that order earns in gross profit. Add repeat purchases below to see if the full year makes up for it.`;
      }
    }

    const scale = Math.max(cac ?? 0, firstBE ?? 0, repeatBE ?? 0) * 1.08;
    return { spend, cust, cac, firstBE, repeatBE, status, verdict, scale, ord };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adSpend, other, customers, aov, margin, orders, cur]);

  const pct = (v: number | null) => (v !== null && r.scale > 0 ? Math.max(2, (v / r.scale) * 100) : 0);

  const tone = {
    healthy: "bg-success-bg text-success-text",
    tight: "bg-peach-50 text-brand-hover",
    losing: "bg-[#fde4e1] text-[#a4291c]",
    none: "bg-surface-muted text-muted",
  }[r.status];
  const label = { healthy: "Healthy", tight: "Tight", losing: "Losing money", none: "Waiting for inputs" }[r.status];

  const card = "rounded-[20px] border border-[rgba(18,18,18,0.04)] bg-white card-shadow";

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <form className={`${card} flex flex-col gap-5 p-5 sm:p-7`} onSubmit={(e) => e.preventDefault()} aria-label="CAC calculator inputs">
          <div className="flex flex-col gap-[6px]">
            <label htmlFor={`${uid}-cur`} className="text-[14px] font-semibold text-ink">
              Currency
            </label>
            <select
              id={`${uid}-cur`}
              value={cur}
              onChange={(e) => setCur(e.target.value as typeof cur)}
              className={fieldCls}
            >
              {currencies.map((x) => (
                <option key={x.code} value={x.code}>
                  {x.symbol} {x.code}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field uid={uid} id="ad" label="Ad spend" value={adSpend} set={setAdSpend} prefix={c.symbol} hint="Meta, Google and any other paid channels." />
            <Field uid={uid} id="oth" label="Other acquisition costs" value={other} set={setOther} prefix={c.symbol} hint="Agency fees, creative, tools." />
            <Field uid={uid} id="cus" label="New customers acquired" value={customers} set={setCustomers} hint="First-time buyers only." />
            <Field uid={uid} id="aov" label="Average order value" value={aov} set={setAov} prefix={c.symbol} />
            <Field uid={uid} id="gm" label="Gross margin" value={margin} set={setMargin} suffix="%" hint="After product, shipping and payment costs." />
            <Field uid={uid} id="ord" label="Orders per customer (12 months)" value={orders} set={setOrders} hint="Optional. Leave blank to ignore repeat orders." />
          </div>
        </form>

        <section className={`${card} flex flex-col gap-5 p-5 sm:p-7`} aria-labelledby={`${uid}-res`}>
          <h2 id={`${uid}-res`} className="font-display text-[22px] font-extrabold tracking-[-0.5px] text-ink">
            Your results
          </h2>
          <div aria-live="polite" className="flex flex-col gap-5">
            <div className="grid gap-3 sm:grid-cols-3">
              <Stat title="Blended CAC" value={r.cac !== null ? money(r.cac) : "n/a"} accent />
              <Stat title="Break-even CAC, first order" value={r.firstBE !== null ? money(r.firstBE) : "n/a"} />
              <Stat title="Break-even CAC, with repeats" value={r.repeatBE !== null ? money(r.repeatBE) : "n/a"} />
            </div>

            <div className={`rounded-[14px] px-4 py-3 ${tone}`}>
              <p className="text-[13px] font-semibold uppercase tracking-[1px]">{label}</p>
              <p className="mt-1 text-[15px] leading-[1.5]">{r.verdict}</p>
            </div>

            <div className="flex flex-col gap-3" role="img" aria-label={
              r.cac !== null
                ? `Bar chart. CAC ${money(r.cac)}${r.firstBE !== null ? `, first-order break-even ${money(r.firstBE)}` : ""}${r.repeatBE !== null ? `, break-even with repeat orders ${money(r.repeatBE)}` : ""}.`
                : "Bar chart waiting for inputs."
            }>
              <Bar name="Your CAC" value={r.cac} width={pct(r.cac)} color={r.status === "losing" ? "#ff4d00" : "#171717"} money={money} />
              <Bar name="Break-even, first order" value={r.firstBE} width={pct(r.firstBE)} color="#d5d591" money={money} />
              {r.repeatBE !== null && (
                <Bar name="Break-even, with repeats" value={r.repeatBE} width={pct(r.repeatBE)} color="#c4b8e2" money={money} />
              )}
            </div>
          </div>
        </section>
      </div>

      <section className={`${card} p-5 sm:p-7`} aria-labelledby={`${uid}-f`}>
        <h2 id={`${uid}-f`} className="font-display text-[20px] font-extrabold tracking-[-0.4px] text-ink">
          The formulas behind the numbers
        </h2>
        <ul className="mt-3 grid gap-2 text-[15px] leading-[1.55] text-body md:grid-cols-3">
          <li>
            <strong className="text-ink">Blended CAC</strong> = (ad spend + other acquisition costs) / new customers
          </li>
          <li>
            <strong className="text-ink">Break-even CAC, first order</strong> = average order value x gross margin
          </li>
          <li>
            <strong className="text-ink">Break-even CAC, with repeats</strong> = average order value x gross margin x orders per customer
          </li>
        </ul>
        <p className="mt-3 text-[13px] text-muted">Everything runs in your browser. Nothing you type is sent or stored anywhere.</p>
      </section>

      <section className="flex flex-col items-start justify-between gap-5 rounded-[20px] bg-navy p-6 sm:p-8 md:flex-row md:items-center">
        <div className="max-w-[620px]">
          <p className="font-display text-[24px] font-extrabold leading-[1.15] tracking-[-0.6px] text-white sm:text-[30px]">
            Want this number lower?
          </p>
          <p className="mt-2 text-[16px] leading-[1.5] text-navy-muted">
            Book a free audit and we will show you where your tracking, creative and campaign structure are inflating CAC.
          </p>
        </div>
        <Link
          href="/book-call"
          className="btn-light inline-flex items-center justify-center whitespace-nowrap rounded-[16px] px-6 py-4 text-[16px]"
        >
          Get my free audit
        </Link>
      </section>
    </div>
  );
}

function Stat({ title, value, accent }: { title: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-[14px] p-4 ${accent ? "bg-ink text-white" : "bg-surface-muted text-ink"}`}>
      <p className={`text-[12.5px] leading-[1.3] ${accent ? "text-white/70" : "text-muted"}`}>{title}</p>
      <p className="mt-1 break-words font-display text-[26px] font-extrabold tracking-[-0.8px]">{value}</p>
    </div>
  );
}

function Bar({
  name,
  value,
  width,
  color,
  money,
}: {
  name: string;
  value: number | null;
  width: number;
  color: string;
  money: (n: number) => string;
}) {
  return (
    <div>
      <div className="flex justify-between gap-3 text-[13.5px] text-body">
        <span>{name}</span>
        <span className="font-semibold text-ink">{value !== null ? money(value) : "n/a"}</span>
      </div>
      <div className="mt-1 h-[14px] w-full overflow-hidden rounded-full bg-sand">
        <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${width}%`, background: color }} />
      </div>
    </div>
  );
}

const fieldCls =
  "w-full rounded-[12px] border border-line bg-white px-4 py-3 text-[16px] text-ink placeholder:text-subtle focus:border-brand";

function Field({
  uid,
  id,
  label: l,
  value,
  set,
  prefix,
  suffix,
  hint,
}: {
  uid: string;
  id: string;
  label: string;
  value: string;
  set: (v: string) => void;
  prefix?: string;
  suffix?: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-[6px]">
      <label htmlFor={`${uid}-${id}`} className="text-[14px] font-semibold text-ink">
        {l}
      </label>
      <div className="relative">
        {prefix && (
          <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
            {prefix}
          </span>
        )}
        <input
          id={`${uid}-${id}`}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => set(e.target.value)}
          aria-describedby={hint ? `${uid}-${id}-h` : undefined}
          className={`${fieldCls} ${prefix ? "pl-9" : ""} ${suffix ? "pr-12" : ""}`}
        />
        {suffix && (
          <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
            {suffix}
          </span>
        )}
      </div>
      {hint && (
        <p id={`${uid}-${id}-h`} className="text-[13px] leading-[1.4] text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

