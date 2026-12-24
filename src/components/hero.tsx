import Image from "next/image";
import { SITE } from "@/data/content";
import { Snow } from "./snow";

export function Hero({ logos }: { logos: { name: string; src: string | null }[] }) {
  return (
    <header className="relative flex min-h-screen flex-col items-center justify-between gap-5 overflow-hidden bg-night px-4 pt-5 pb-9 text-cream supports-[height:100svh]:min-h-[100svh] sm:pt-8">
      {/* Nền kem để logo giữ đúng màu gốc và luôn rõ trên nền xanh. */}
      <ul className="z-10 grid w-full max-w-2xl grid-cols-3 items-center rounded-md bg-cream py-2.5 sm:py-3">
        {logos.map((logo) => (
          <li key={logo.name} className="relative mx-2.5 flex h-13 items-center justify-center sm:mx-6 sm:h-18">
            {logo.src ? (
              <Image src={logo.src} alt={logo.name} fill unoptimized priority className="object-contain" />
            ) : (
              <span className="text-center text-[13px] leading-tight font-bold text-pine sm:text-base">{logo.name}</span>
            )}
          </li>
        ))}
      </ul>

      <div className="z-10 flex w-full flex-col items-center">
        <div className="relative w-[min(108%,66svh,640px)] max-w-none [container-type:inline-size]">
          <Image src="/vong-thong.webp" alt="" width={1100} height={983} priority sizes="(min-width: 640px) 640px, 105vw" className="h-auto w-full" />
          <h1 className="absolute inset-0 flex flex-col items-center justify-center pb-[8%] text-[10.4cqw] leading-[1.17] font-extrabold tracking-tight">
            {SITE.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
        </div>
        <p className="mt-3 px-4 text-center text-lg font-medium text-balance text-[#ecdcb6] sm:text-xl">{SITE.subtitle}</p>
      </div>

      <a href="#loi-chuc" className="btn btn-gold z-10 min-w-48">
        {SITE.exploreButton}
      </a>
      <Snow />
    </header>
  );
}
