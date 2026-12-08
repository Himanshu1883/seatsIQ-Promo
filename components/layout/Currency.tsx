"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { Check, ChevronDown } from "lucide-react";

// EUR reference rates, 7 Dec 2026. https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html
const rates = {
  GBP: 0.8367,
  EUR: 1,
  USD: 1.0865,
  INR: 100.751,
  CAD: 1.5447,
  AUD: 1.6482,
  CHF: 0.9259,
};
type Code = keyof typeof rates;
const codes = Object.keys(rates) as Code[];
const names = [
  "British pound",
  "Euro",
  "US dollar",
  "Indian rupee",
  "Canadian dollar",
  "Australian dollar",
  "Swiss franc",
];
const storage = "seatsiq-currency";
function moneyTools(code: Code) {
  const fmt = new Intl.NumberFormat(code === "INR" ? "en-IN" : "en-GB", {
    style: "currency",
    currency: code,
    maximumFractionDigits: 0,
  });
  const convert = (amount: number, from: Code) =>
    Math.round((amount * rates[code]) / rates[from]);
  return {
    code,
    convert,
    format: fmt.format,
    formatMoney: (amount: number, from: Code, quantity = 1) =>
      fmt.format(convert(amount, from) * quantity),
  };
}
const Currency = createContext({
  ...moneyTools("GBP"),
  choose: (_code: Code) => {},
});
export const useCurrency = () => useContext(Currency);
export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [code, set] = useState<Code>("GBP");
  useEffect(() => {
    function read() {
      try {
        const saved = localStorage.getItem(storage) as Code;
        if (codes.includes(saved)) set(saved);
      } catch {}
    }
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, []);
  const value = useMemo(
    () => ({
      ...moneyTools(code),
      choose: (c: Code) => {
        set(c);
        try {
          localStorage.setItem(storage, c);
        } catch {}
      },
    }),
    [code],
  );
  return <Currency.Provider value={value}>{children}</Currency.Provider>;
}
export function CurrencyPicker({ onOpen }: { onOpen: () => void }) {
  const { code, choose } = useCurrency();
  const [open, set] = useState(false);
  const box = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (!box.current?.contains(e.target as Node)) set(false);
    }
    document.addEventListener("pointerdown", outside);
    box.current
      ?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
      ?.focus({ preventScroll: true });
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close() {
    set(false);
    trigger.current?.focus({ preventScroll: true });
  }
  return (
    <div
      ref={box}
      className="currencyPicker"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          close();
        }
        if (open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
          e.preventDefault();
          const items = Array.from(
            box.current!.querySelectorAll<HTMLButtonElement>(
              ".currencyList button",
            ),
          );
          const i = items.indexOf(document.activeElement as HTMLButtonElement);
          items[
            (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length
          ].focus();
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        className="currencyTrigger"
        aria-label={"Change currency, " + code}
        aria-expanded={open}
        onClick={() => {
          onOpen();
          set(!open);
        }}
      >
        {code}
        <ChevronDown size={14} />
      </button>
      {open && (
        <div
          className="currencyList"
          role="group"
          aria-label="Display currency"
        >
          <strong>Display currency</strong>
          {codes.map((c, i) => (
            <button
              key={c}
              aria-pressed={code === c}
              onClick={() => {
                choose(c);
                close();
              }}
            >
              <b>{c}</b>
              {names[i]}
              {code === c && <Check size={16} />}
            </button>
          ))}
          <small>
            ECB rates · 7 Dec 2026
            <br />
            Sample prices rounded per ticket
          </small>
        </div>
      )}
    </div>
  );
}
