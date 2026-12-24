import { readdirSync } from "node:fs";
import path from "node:path";
import { COMPANIES, STAFF, type CompanyId } from "@/data/content";

/** Một mục trên không gian chung. `photo` là đường dẫn đã xác nhận có thật, hoặc null. */
export interface Card {
  id: number;
  photo: string | null;
  name: string;
  company: CompanyId | null;
  wish: string;
}

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const normalize = (name: string) => name.normalize("NFC").trim().toLowerCase();
const stem = (name: string) => normalize(name).replace(/\.[^.]+$/, "");

function listImages(folder: string): string[] {
  try {
    return readdirSync(path.join(process.cwd(), "public", folder)).filter((f) => IMAGE.test(f));
  } catch {
    return [];
  }
}

/**
 * Tìm file thật ứng với tên ghi trong content.ts. Bỏ qua khác biệt chữ hoa/thường và
 * đuôi file, vì "IMG_01.JPG" mở được trên Windows nhưng sẽ hỏng trên Vercel nếu ghi "img_01.jpg".
 */
function resolve(folder: string, files: string[], wanted: string | undefined): string | null {
  if (!wanted?.trim()) return null;
  const found =
    files.find((f) => normalize(f) === normalize(wanted)) ??
    files.find((f) => stem(f) === (IMAGE.test(wanted) ? stem(wanted) : normalize(wanted)));
  return found ? `/${folder}/${encodeURIComponent(found)}` : null;
}

/** Chạy lúc build. Ảnh chưa có file sẽ là null, nên trang không bao giờ gọi tới ảnh không tồn tại. */
export function loadCards(): Card[] {
  const files = listImages("staff");
  return STAFF.map((entry, id) => ({
    id,
    photo: resolve("staff", files, entry.photo),
    name: entry.name?.trim() ?? "",
    company: entry.company ?? null,
    wish: entry.wish?.trim() ?? "",
  })).filter((card) => card.photo || card.wish);
}

export function loadLogos(): { name: string; src: string | null }[] {
  const files = listImages("logos");
  return Object.values(COMPANIES).map(({ name, logo }) => ({ name, src: resolve("logos", files, logo) }));
}
