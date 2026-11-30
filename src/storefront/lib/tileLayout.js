// Bố cục khối danh mục trang chủ: lưới 12 cột trên máy tính.
// - Bố cục gốc (8 ô, chưa chỉnh cỡ): giữ đúng vị trí cũ (LEGACY_AREAS).
// - Bố cục tự do: mỗi ô có w (số cột 2–12) và h (số hàng 1–3), xếp tự động lấp chỗ trống (dense).
// Dùng chung cho web khách (Home.jsx) và trang quản lý (HomeTilesEditor.jsx) để hình thu nhỏ giống hệt ngoài web.

export const LEGACY_AREAS = ["1/1/3/6", "1/6/2/13", "2/6/4/9", "2/9/3/13", "3/9/5/13", "3/1/4/6", "4/1/5/5", "4/5/5/9"];
// Cỡ (cột x hàng) của 8 ô gốc, theo đúng thứ tự xếp tự động để ra lại bố cục cũ (ô 5 và 6 đổi chỗ).
export const LEGACY_SIZES = [[5, 2], [7, 1], [3, 2], [4, 1], [4, 2], [5, 1], [4, 1], [4, 1]];
export const COLS = 12;
export const MAX_TILES = 16;
export const ROW_H = { min: 120, max: 280, def: 176 };

const clampW = (w) => Math.min(COLS, Math.max(2, Math.round(Number(w) || 4)));
const clampH = (h) => Math.min(3, Math.max(1, Math.round(Number(h) || 1)));

/** Đang dùng bố cục tự do chưa (có ô đặt cỡ, hoặc số ô khác 8). */
export const isFree = (tiles) => (tiles || []).length !== 8 || (tiles || []).some((t) => t && (t.w || t.h));

/** Cỡ của ô thứ i (bố cục tự do). */
export const sizeOf = (t, i) => (t && t.w ? [clampW(t.w), clampH(t.h)] : LEGACY_SIZES[i] ? LEGACY_SIZES[i] : [4, 1]);

/**
 * Chuyển 8 ô gốc sang bố cục tự do mà vẫn giữ nguyên hình: gán w/h cho từng ô, đổi chỗ ô 5 và 6
 * để thuật toán xếp tự động ra đúng vị trí cũ. Đã là bố cục tự do thì chỉ điền w/h còn thiếu.
 */
export function toFree(tiles) {
  if (isFree(tiles)) return tiles.map((t, i) => (t.w ? t : { ...t, w: sizeOf(t, i)[0], h: sizeOf(t, i)[1] }));
  const sized = tiles.map((t, i) => ({ ...t, w: [5, 7, 3, 4, 4, 5, 4, 4][i], h: [2, 1, 2, 1, 2, 1, 1, 1][i] }));
  return [sized[0], sized[1], sized[2], sized[3], sized[5], sized[4], sized[6], sized[7]];
}

/**
 * Mô phỏng xếp lưới (giống CSS grid-auto-flow: row dense) để biết số hàng và số ô lưới còn trống.
 * Trả { rows, empty, pos: [{ r, c }], gaps: [{ r, c, w, h }] } (gaps = khoảng trống, tối đa cao 3 hàng).
 */
export function simulate(tiles) {
  const grid = [];
  const free = (r, c, w, h) => {
    if (c + w > COLS) return false;
    for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (grid[y]?.[x]) return false;
    return true;
  };
  const pos = (tiles || []).map((t, i) => {
    const [w, h] = sizeOf(t, i);
    for (let r = 0; r < 200; r++) for (let c = 0; c <= COLS - w; c++) {
      if (free(r, c, w, h)) {
        for (let y = r; y < r + h; y++) { grid[y] = grid[y] || []; for (let x = c; x < c + w; x++) grid[y][x] = 1; }
        return { r, c };
      }
    }
    return { r: 0, c: 0 };
  });
  const rows = grid.length;
  let used = 0;
  grid.forEach((row) => row && row.forEach((v) => { if (v) used += 1; }));
  // Các khoảng trống (hình chữ nhật) trên lưới, để trang quản lý gợi ý thêm ô vừa khít.
  const covered = new Set();
  const isFreeCell = (y, x) => !grid[y]?.[x] && !covered.has(y * COLS + x);
  const gaps = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < COLS; x++) {
    if (!isFreeCell(y, x)) continue;
    let w = 1; while (x + w < COLS && isFreeCell(y, x + w)) w++;
    let h = 1; while (y + h < rows && h < 3 && Array.from({ length: w }, (_, k) => isFreeCell(y + h, x + k)).every(Boolean)) h++;
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) covered.add(yy * COLS + xx);
    gaps.push({ r: y, c: x, w, h });
  }
  return { rows, empty: rows * COLS - used, pos, gaps };
}
