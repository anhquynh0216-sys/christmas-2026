"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { COMPANIES, HEART_WORDS } from "@/data/content";
import type { Card } from "@/lib/assets";
import { buildHeart } from "@/lib/heart";
import { Photo } from "./photo";
import { Slideshow } from "./slideshow";
import { SubmitLink } from "./submit-link";

const SLIDESHOW_HASH = "#trinh-chieu";

export function Gallery({ cards }: { cards: Card[] }) {
  const [view, setView] = useState<"heart" | "grid">("heart");
  const [open, setOpen] = useState<Card | null>(null);
  const [showing, setShowing] = useState(false);
  const wishes = useMemo(() => cards.filter((c) => c.wish), [cards]);

  // Mở thẳng đường dẫn .../#trinh-chieu trên TV là vào ngay phần trình chiếu.
  useEffect(() => {
    const sync = () => setShowing(location.hash === SLIDESHOW_HASH);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const startShow = () => {
    // Phải gọi ngay trong lần nhấn, nếu không trình duyệt sẽ từ chối. iPhone không hỗ trợ.
    document.documentElement.requestFullscreen?.().catch(() => undefined);
    location.hash = SLIDESHOW_HASH;
  };
  const endShow = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    history.replaceState(null, "", location.pathname + location.search);
    setShowing(false);
  };

  // Máy tính: bốn thẻ đầu đứng hai bên trái tim, phần còn lại nằm bên dưới.
  const beside = wishes.slice(0, 4);
  const below = wishes.slice(4);

  return (
    <section id="khong-gian-chung" className="bg-night px-4 py-16 text-cream sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
          Không gian Giáng sinh chung
        </h2>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <div role="group" aria-label="Cách xem" className="flex rounded-full bg-night-deep p-1">
            {(["heart", "grid"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={view === mode}
                onClick={() => setView(mode)}
                className="min-h-11 rounded-full px-5 font-semibold transition-colors aria-pressed:bg-cream aria-pressed:text-pine"
              >
                {mode === "heart" ? "Trái tim" : "Lưới"}
              </button>
            ))}
          </div>
          <button type="button" onClick={startShow} className="btn border-[1.5px] border-cream/50 hover:bg-cream/10">
            Trình chiếu TV
          </button>
          <SubmitLink />
        </div>

        {view === "heart" ? (
          <div className="mt-10 animate-appear">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,2.3fr)_1fr]">
              <Column cards={beside.slice(0, 2)} onOpen={setOpen} />
              <Heart cards={cards} onOpen={setOpen} />
              <Column cards={beside.slice(2)} onOpen={setOpen} />
            </div>
            {/* Điện thoại: đủ mọi thẻ nằm dưới trái tim. */}
            <CardGrid cards={wishes} onOpen={setOpen} className="mt-10 lg:hidden" />
            <CardGrid cards={below} onOpen={setOpen} className="mt-14 hidden lg:block" />
          </div>
        ) : (
          <CardGrid cards={cards} onOpen={setOpen} className="mt-10 animate-appear" />
        )}
      </div>

      <Lightbox card={open} onClose={() => setOpen(null)} />
      {showing && <Slideshow cards={wishes} onClose={endShow} />}
    </section>
  );
}

function Heart({ cards, onOpen }: { cards: Card[]; onOpen: (card: Card) => void }) {
  const photos = useMemo(() => cards.filter((c) => c.photo), [cards]);
  const { columns, cells } = useMemo(() => buildHeart(photos.length), [photos.length]);

  return (
    <div
      className="mx-auto grid w-full max-w-2xl animate-beat gap-1 sm:gap-1.5"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {cells.map((cell, i) => {
        const card = cell.photoIndex === null ? null : photos[cell.photoIndex];
        const place = { gridRow: cell.row + 1, gridColumn: cell.column + 1 };
        const word = <WordTile word={HEART_WORDS[i % HEART_WORDS.length]} tone={i} />;
        return card ? (
          <button
            key={i}
            type="button"
            style={place}
            onClick={() => onOpen(card)}
            aria-label={card.name ? `Xem ảnh của ${card.name}` : "Xem ảnh"}
            className="relative aspect-square overflow-hidden rounded-[3px] bg-pine transition-transform duration-300 hover:z-10 hover:scale-110"
          >
            <Photo src={card.photo} alt="" sizes={`(min-width: 1024px) ${Math.round(680 / columns)}px, ${Math.round(100 / columns)}vw`} fallback={word} />
          </button>
        ) : (
          <div key={i} style={place} aria-hidden className="relative aspect-square overflow-hidden rounded-[3px]">
            {word}
          </div>
        );
      })}
    </div>
  );
}

const TONES = ["bg-cream text-pine", "bg-leaf text-white", "bg-champagne text-night-deep", "bg-pine text-champagne"];

function WordTile({ word, tone }: { word: string; tone: number }) {
  return (
    <span className={`absolute inset-0 grid place-items-center [container-type:inline-size] ${TONES[(tone * 3 + Math.floor(tone / 4)) % 4]}`}>
      <span className="text-center text-[22cqw] leading-[1.25] font-bold">
        {word.split(" ").map((part, i) => (
          <span key={i} className="block">
            {part}
          </span>
        ))}
      </span>
    </span>
  );
}

function Column({ cards, onOpen }: { cards: Card[]; onOpen: (card: Card) => void }) {
  return (
    <div className="hidden flex-col gap-6 lg:flex">
      {cards.map((card) => (
        <WishCard key={card.id} card={card} onOpen={onOpen} />
      ))}
    </div>
  );
}

function CardGrid({ cards, onOpen, className }: { cards: Card[]; onOpen: (card: Card) => void; className: string }) {
  return (
    <div className={`columns-2 gap-3 sm:gap-5 md:columns-3 xl:columns-4 ${className}`}>
      {cards.map((card) => (
        <div key={card.id} className="mb-3 break-inside-avoid sm:mb-5">
          <WishCard card={card} onOpen={onOpen} />
        </div>
      ))}
    </div>
  );
}

function Signature({ card }: { card: Card }) {
  if (!card.name && !card.company) return null;
  return (
    <span className="mt-3 block text-[15px] leading-snug">
      {card.name && <span className="block font-bold">{card.name}</span>}
      {card.company && <span className="block text-bronze">{COMPANIES[card.company].name}</span>}
    </span>
  );
}

function WishCard({ card, onOpen }: { card: Card; onOpen: (card: Card) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(card)}
      className="block w-full rounded-[3px] bg-cream p-2 sm:p-2.5 text-left text-ink shadow-[0_8px_18px_rgb(3_20_15/0.4)] transition-colors hover:bg-white"
    >
      {card.photo && (
        <span className="relative block aspect-[4/5] overflow-hidden bg-cream-deep">
          <Photo
            src={card.photo}
            alt={card.name ? `Ảnh ${card.name}` : "Ảnh nhân viên"}
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
            fallback={<FestiveMark />}
          />
        </span>
      )}
      {(card.wish || card.name || card.company) && (
        <span className={`block px-1.5 pb-2 sm:px-2 ${card.photo ? "pt-3.5" : "pt-2"}`}>
          {!card.photo && <Star />}
          {card.wish && <span className="line-clamp-6 text-[15px] leading-relaxed sm:text-base font-medium">{card.wish}</span>}
          <Signature card={card} />
        </span>
      )}
    </button>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="mb-2.5 size-7 text-champagne" aria-hidden>
      <path fill="currentColor" d="M12 0c1 7.6 4.4 11 12 12-7.6 1-11 4.4-12 12-1-7.6-4.4-11-12-12C7.6 11 11 7.6 12 0z" />
    </svg>
  );
}

function FestiveMark() {
  return (
    <span className="absolute inset-0 grid place-items-center bg-pine text-3xl font-extrabold text-champagne">An lành</span>
  );
}

function Lightbox({ card, onClose }: { card: Card | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (card && !ref.current?.open) ref.current?.showModal();
    if (!card && ref.current?.open) ref.current.close();
  }, [card]);

  return (
    <dialog
      ref={ref}
      aria-label="Xem lời chúc"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto max-h-[calc(100dvh-24px)] w-[min(560px,calc(100vw-24px))] max-w-none overflow-y-auto rounded-md bg-cream text-ink backdrop:bg-[#051a13]/85"
    >
      {card && (
        <div>
          {card.photo && (
            <div className="relative h-[min(62dvh,620px)] bg-night-deep">
              <Photo
                src={card.photo}
                alt={card.name ? `Ảnh ${card.name}` : "Ảnh nhân viên"}
                sizes="(min-width: 600px) 560px, 100vw"
                className="object-contain"
                fallback={<FestiveMark />}
              />
            </div>
          )}
          <div className="p-6">
            {!card.photo && <Star />}
            {card.wish && <p className="text-lg leading-relaxed font-medium whitespace-pre-line">{card.wish}</p>}
            <Signature card={card} />
            <button type="button" onClick={onClose} className="btn mt-6 w-full bg-pine text-cream hover:bg-[#1f6350]">
              Đóng
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
