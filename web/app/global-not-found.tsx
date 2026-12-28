import Link from "next/link";
import { BrandLogo, BrandWordmark } from "@/components/ui/brand-logo";
import { rootMetadata } from "@/lib/root-metadata";
import { publicFonts } from "@/fonts";
import "./globals.css";

// The app has two root layouts ([locale] and (dashboard)), so unmatched URLs use this page.
export const metadata = {
  ...rootMetadata,
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <html lang="pt-BR" className={`h-full antialiased ${publicFonts}`}>
      <body className="min-h-full flex flex-col">
    <div className="min-h-screen bg-bg text-text font-sans flex flex-col">
      {/* Nav */}
      <nav className="border-b border-border-soft px-6 sm:px-10 py-4 flex items-center justify-between">
        <Link href="/pt">
          <BrandWordmark size={26} variant="color" />
        </Link>
        <Link
          href="/pt"
          className="text-sm text-text-3 hover:text-text transition-colors"
        >
          Voltar ao início
        </Link>
      </nav>

      {/* Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="flex flex-col items-center text-center max-w-[480px]">
                    <BrandLogo size={120} className="mb-8" />

          {/* Message */}
          <h1 className="text-[22px] font-semibold tracking-tight mb-3">
            Página não encontrada
          </h1>
          <p className="text-[15px] text-text-3 leading-relaxed mb-8">
            Esta página não existe ou mudou de endereço.
          </p>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/pt"
              className="inline-flex items-center justify-center bg-accent text-white px-5 py-2.5 rounded-[8px] text-[14px] font-medium transition-[color,background-color,border-color,opacity,transform,box-shadow] hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
            >
              Ir para o início
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center justify-center border border-border-strong px-5 py-2.5 rounded-[8px] text-[14px] text-text-2 transition-[color,background-color,border-color,opacity,transform,box-shadow] hover:bg-text/[0.04] hover:scale-[1.02] active:scale-[0.98]"
            >
              Abrir o painel
            </Link>
          </div>
        </div>
      </main>

    </div>
      </body>
    </html>
  );
}
