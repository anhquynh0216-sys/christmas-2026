"use client";

import { useRef, useState } from "react";
import { GREETINGS } from "@/data/content";
import { SubmitLink } from "./submit-link";

/** Thứ tự ngẫu nhiên, đi hết danh sách mới lặp lại, và không mở lượt mới bằng câu vừa xem. */
function shuffle(length: number, previous: number | null): number[] {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (length > 1 && order[0] === previous) [order[0], order[1]] = [order[1], order[0]];
  return order;
}

export function Greeting() {
  const [current, setCurrent] = useState<number | null>(null);
  const [draws, setDraws] = useState(0);
  const queue = useRef<number[]>([]);

  const draw = () => {
    if (queue.current.length === 0) queue.current = shuffle(GREETINGS.length, current);
    setCurrent(queue.current.shift() ?? null);
    setDraws((n) => n + 1);
  };

  return (
    <section id="loi-chuc" className="flex flex-col items-center px-5 py-16 text-center sm:py-24">
      <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
        Có một lời chúc dành cho bạn
      </h2>

      {/* key đổi theo mỗi lần mở để tấm thẻ đung đưa lại từ đầu */}
      <div key={draws} className={`mt-5 w-full max-w-2xl origin-top ${draws > 0 ? "animate-swing" : ""}`}>
        <span aria-hidden className="relative z-10 mx-auto block h-18 w-0.5 bg-[#b79a5e]" />
        <div
          aria-live="polite"
          className="relative -mt-6 flex min-h-68 items-center justify-center bg-pine px-7 pt-14 pb-10 text-cream [clip-path:polygon(56px_0,calc(100%-56px)_0,100%_56px,100%_100%,0_100%,0_56px)] sm:px-16"
        >
          <span aria-hidden className="absolute top-4 left-1/2 size-4.5 -translate-x-1/2 rounded-full border-4 border-champagne bg-cream" />
          <p className={`text-xl leading-normal font-semibold text-balance sm:text-[27px] ${draws > 0 ? "animate-appear" : "text-cream/80"}`}>
            {current === null ? "Nhấn nút bên dưới để mở tấm thẻ này." : GREETINGS[current]}
          </p>
        </div>
      </div>

      <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
        <button type="button" onClick={draw} className="btn bg-pine text-cream hover:bg-[#1f6350]">
          {current === null ? "Mở lời chúc" : "Mở lời chúc khác"}
        </button>
        <SubmitLink className="btn border-[1.5px] border-pine text-pine hover:bg-[#e6efe4]" />
      </div>
    </section>
  );
}
