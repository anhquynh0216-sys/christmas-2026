/** Hình trái tim ghép từ ô vuông. "X" là ô có nội dung. */
const SHAPES = [
  [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."],
  [".XXX.XXX.", "XXXXXXXXX", "XXXXXXXXX", "XXXXXXXXX", ".XXXXXXX.", "..XXXXX..", "...XXX...", "....X...."],
  [
    "..XXX.XXX..", ".XXXXXXXXX.", "XXXXXXXXXXX", "XXXXXXXXXXX", "XXXXXXXXXXX", ".XXXXXXXXX.", "..XXXXXXX..",
    "...XXXXX...", "....XXX....", ".....X.....",
  ],
];

export interface HeartCell {
  row: number;
  column: number;
  /** Vị trí trong danh sách ảnh, hoặc null nếu ô này hiện thẻ chữ. */
  photoIndex: number | null;
}

/** Chọn trái tim nhỏ nhất chứa đủ ảnh. Ảnh nằm từ giữa ra, thẻ chữ lấp phần viền. */
export function buildHeart(photoCount: number): { columns: number; cells: HeartCell[] } {
  const count = (shape: string[]) => shape.join("").replaceAll(".", "").length;
  const shape = SHAPES.find((s) => count(s) >= photoCount) ?? SHAPES[SHAPES.length - 1];
  const columns = shape[0].length;
  const middle = { row: (shape.length - 1) * 0.4, column: (columns - 1) / 2 };
  const cells: HeartCell[] = shape.flatMap((line, row) =>
    [...line].flatMap((mark, column) => (mark === "X" ? [{ row, column, photoIndex: null }] : [])),
  );
  const distance = (c: HeartCell) => Math.hypot(c.row - middle.row, c.column - middle.column);
  [...cells]
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, photoCount)
    .forEach((cell, index) => (cell.photoIndex = index));
  return { columns, cells };
}
