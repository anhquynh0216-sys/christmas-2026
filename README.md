# Giáng Sinh Kết Nối 2026

Website tĩnh của Phúc Thiện Pharma, Phúc Thịnh Vaccine và 3D Tech Vision. Next.js, TypeScript, Tailwind CSS. Không cần cơ sở dữ liệu hay biến môi trường.

## Thêm nội dung

| Muốn | Làm |
|---|---|
| Thêm logo | Bỏ vào `public/logos/`: `phuc-thien.png`, `phuc-thinh.png`, `3dtv.png` |
| Thêm ảnh nhân viên | Bỏ vào `public/staff/`, đặt tên `01.jpg`, `02.jpg`... Nhận JPG, PNG, WebP, AVIF |
| Sửa lời chúc, tên người, tên ảnh | `src/data/content.ts` |
| Hiện nút gửi lời chúc | Dán link Google Form vào `SUBMIT_FORM_URL` trong `src/data/content.ts` |

Ảnh chưa có thì ô đó hiện thẻ chữ. Ảnh HEIC của iPhone phải đổi sang JPG trước. Trái tim chứa tối đa 73 ảnh; ảnh dư vẫn có trong chế độ Lưới.

## Chạy thử và triển khai

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Đẩy mã nguồn lên GitHub, vào Vercel chọn **Add New > Project**, chọn repository, nhấn **Deploy**. Mỗi lần đẩy ảnh hoặc sửa chữ lên GitHub, Vercel tự cập nhật website.

Trên TV, mở `https://ten-mien/#trinh-chieu`. Phím mũi tên chuyển tấm, phím cách tạm dừng, Esc thoát.
