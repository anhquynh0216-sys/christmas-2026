import "@fontsource-variable/montserrat/wght.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

// Vercel tự cung cấp tên miền này; ảnh xem trước trên Zalo cần địa chỉ đầy đủ.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(domain ? `https://${domain}` : "http://localhost:3000"),
  title: "Giáng Sinh Kết Nối 2026",
  description: "Gửi một lời chúc, trao thêm niềm vui.",
  // Trang có ảnh nhân viên nên không để công cụ tìm kiếm lập chỉ mục.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Giáng Sinh Kết Nối 2026",
    description: "Gửi một lời chúc, trao thêm niềm vui.",
    locale: "vi_VN",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0c3328" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
