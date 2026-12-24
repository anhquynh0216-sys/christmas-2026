"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

/** Ảnh lấp đầy khung chứa. Nếu file bị hỏng thì hiện `fallback` thay vì biểu tượng vỡ ảnh. */
export function Photo({
  src,
  alt,
  sizes,
  fallback,
  className = "object-cover object-top",
}: {
  src: string | null;
  alt: string;
  sizes: string;
  fallback: ReactNode;
  className?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  if (!src || failed === src) return <>{fallback}</>;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() => setFailed(src)}
      // Ảnh có thể lỗi trước khi React sẵn sàng; kiểm tra lại ngay khi gắn vào trang.
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(src);
      }}
    />
  );
}
