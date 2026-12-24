"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { COMPANIES, SITE } from "@/data/content";
import type { Card } from "@/lib/assets";
import { Photo } from "./photo";
import { Snow } from "./snow";

/** Tấm 0 là tấm tiêu đề, sau đó tới từng lời chúc rồi quay lại từ đầu. */
export function Slideshow({ cards, onClose }: { cards: Card[]; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [idle, setIdle] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const total = cards.length + 1;
  const card = index === 0 ? null : cards[index - 1];

  const step = useCallback((delta: number) => setIndex((i) => (i + delta + total) % total), [total]);

  useEffect(() => {
    dialog.current?.focus();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  // Lời chúc dài được chiếu lâu hơn, từ 7 đến 20 giây.
  useEffect(() => {
    if (paused) return;
    const time = card ? Math.min(20_000, 8_000 + card.wish.length * 40) : 7_000;
    const timer = setTimeout(() => step(1), time);
    return () => clearTimeout(timer);
  }, [card, paused, step]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === " " && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, onClose]);

  // Ẩn nút và con trỏ sau vài giây không chạm tới.
  useEffect(() => {
    let timer = 0;
    const wake = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), 4000);
    };
    const events = ["pointermove", "pointerdown", "keydown"] as const;
    wake();
    events.forEach((e) => window.addEventListener(e, wake));
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, wake));
    };
  }, []);

  // Giữ màn hình không tự tắt khi chiếu lâu.
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    let closed = false;
    const request = async () => {
      if (document.visibilityState !== "visible" || !("wakeLock" in navigator)) return;
      const next = await navigator.wakeLock.request("screen").catch(() => null);
      if (closed) void next?.release();
      else lock = next;
    };
    void request();
    document.addEventListener("visibilitychange", request);
    return () => {
      closed = true;
      document.removeEventListener("visibilitychange", request);
      void lock?.release();
    };
  }, []);

  const hidden = idle && !paused;
  const textSize = !card ? "" : card.wish.length <= 110 ? "text-[4cqw]" : card.wish.length <= 240 ? "text-[3cqw]" : "text-[2.2cqw]";

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Trình chiếu lời chúc"
      tabIndex={-1}
      className={`fixed inset-0 z-50 overflow-hidden outline-none bg-night-deep text-cream ${hidden ? "cursor-none" : ""}`}
    >
      {/* Khung 16:9 vừa khít màn hình ngang. Điện thoại cầm dọc dùng trọn màn hình. */}
      <div className="absolute top-1/2 left-1/2 aspect-video w-[min(100vw,177.78dvh)] -translate-1/2 overflow-hidden bg-night [container-type:inline-size] portrait:aspect-auto portrait:h-full portrait:w-full">
        <Snow density={0.7} />
        <div key={index} className="absolute inset-0 flex animate-appear items-center justify-center gap-[5cqw] p-[5cqw] portrait:flex-col portrait:pb-24">
          {card ? (
            <>
              {card.photo && (
                <div className="relative h-full w-[40cqw] shrink-0 -rotate-1 border-[1cqw] border-cream bg-cream-deep portrait:h-[48dvh] portrait:w-[80cqw] portrait:shrink">
                  <Photo src={card.photo} alt="" sizes="(orientation: portrait) 80vw, 40vw" fallback={<span className="absolute inset-0 bg-pine" />} />
                </div>
              )}
              <div className={`min-w-0 ${card.photo ? "flex-1 portrait:flex-none portrait:text-center" : "max-w-[76cqw] text-center"}`}>
                <p className={`leading-[1.4] font-semibold text-balance whitespace-pre-line ${textSize} portrait:text-[max(20px,5cqw)]`}>{card.wish}</p>
                {card.name && <p className="mt-[2.4cqw] text-[2.3cqw] font-bold text-champagne portrait:text-[max(18px,4.4cqw)]">{card.name}</p>}
                {card.company && <p className="mt-[0.4cqw] text-[1.6cqw] text-cream/85 portrait:text-base">{COMPANIES[card.company].name}</p>}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center">
              <div className="relative w-[46cqw] [container-type:inline-size] portrait:w-[92cqw]">
                <Image src="/vong-thong.webp" alt="" width={1100} height={983} className="h-auto w-full" />
                <p className="absolute inset-0 flex flex-col items-center justify-center pb-[8%] text-[10.4cqw] leading-[1.17] font-extrabold tracking-tight">
                  {SITE.title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
              </div>
              <p className="mt-[1cqw] text-[2.2cqw] font-medium text-[#ecdcb6] text-balance portrait:mt-4 portrait:px-4 portrait:text-center portrait:text-lg">{SITE.subtitle}</p>
            </div>
          )}
        </div>
      </div>

      <div
        className={`absolute bottom-5 left-1/2 flex -translate-x-1/2 rounded-full bg-night-deep p-1 transition-opacity duration-500 focus-within:opacity-100 ${hidden ? "opacity-0" : ""}`}
      >
        {(
          [
            ["Trước", () => step(-1)],
            [paused ? "Chiếu tiếp" : "Tạm dừng", () => setPaused((p) => !p)],
            ["Sau", () => step(1)],
            ["Thoát", onClose],
          ] as const
        ).map(([label, action]) => (
          <button key={label} type="button" onClick={action} className="min-h-11 rounded-full px-4 text-[15px] font-semibold whitespace-nowrap hover:bg-cream/15">
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
