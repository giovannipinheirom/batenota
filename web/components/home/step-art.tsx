import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";

const FRAME = "flex h-[208px] flex-col justify-center gap-3 overflow-hidden rounded-[18px] bg-[#eef0fb] px-6 text-[15px]";
const PIECE = "pop flex items-center justify-between gap-3 rounded-[10px] bg-white px-4 py-3 shadow-[0_8px_20px_-12px_rgba(17,21,59,0.35)]";
const at = (i: number) => ({ "--i": i }) as React.CSSProperties;
const Done = () => <span className="flex size-6 flex-none items-center justify-center rounded-full bg-via-amarela text-ink"><Check size={15} strokeWidth={3} /></span>;

/** A small scene for each step of the home. Decorative: the text next to it says the same. */
export function StepArt({ step }: { step: "company" | "connect" | "sell" }) {
  const t = useTranslations("Home.steps.art");
  const te = useTranslations("Home.receipt");
  if (step === "company") {
    return (
      <div aria-hidden className={FRAME}>
        <div className={PIECE} style={at(2)}><span className="tabular-nums">11.222.333/0001-81</span><Done /></div>
        <div className={PIECE} style={at(5)}><span>{t("certificate")}</span><Done /></div>
      </div>
    );
  }
  if (step === "connect") {
    return (
      <div aria-hidden className={FRAME}>
        <div className={PIECE} style={at(3)}><span className="min-w-0 truncate">{t("address")}</span><Copy size={17} className="flex-none text-accent" /></div>
        <span className="draw-down mx-auto h-7 w-[3px] flex-none rounded-full bg-accent" style={at(6)} />
        <div className="pop flex items-center justify-between gap-3 rounded-[10px] bg-ink px-4 py-3 text-white" style={at(8)}><span className="min-w-0 truncate">{t("platform")}</span><Done /></div>
      </div>
    );
  }
  return (
    <div aria-hidden className={`${FRAME} relative justify-end! pb-0`}>
      <div className="feed mx-auto w-full max-w-[230px] rounded-t-[10px] bg-white px-5 pb-6 pt-5 shadow-[0_8px_20px_-12px_rgba(17,21,59,0.35)]" style={at(5)}>
        <p className="font-display text-[30px] font-bold leading-none tracking-[-0.02em]">{te("amount")}</p>
        <p className="mt-4 border-t border-dashed border-ink/40 pt-3">{te("issued")}</p>
        <p className="mt-3 border-t border-dashed border-ink/40 pt-3 text-text-2">{te("files")}</p>
      </div>
      <span className="pop absolute bottom-5 right-6 flex size-14 items-center justify-center rounded-full bg-via-amarela text-ink" style={at(12)}><Check size={26} strokeWidth={3} /></span>
    </div>
  );
}
