// Đọc ngày giờ đăng bài. Dùng chung cho web (content.config.ts) và tác vụ hẹn giờ (scripts/due-posts.mjs).
// Giờ không ghi múi giờ được hiểu là giờ Việt Nam.

/** @param {unknown} v @returns {unknown} Date nếu đọc được, ngược lại trả nguyên giá trị để báo lỗi rõ ràng */
export function parsePostDate(v) {
  if (typeof v !== 'string') return v;
  const s = v.trim();
  // Kiểu cũ của trang quản trị: 04/01/2027T06:00 (ngày/tháng/năm)
  const vn = s.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:[T ](\d{2}):(\d{2}))?$/);
  if (vn) return new Date(`${vn[3]}-${vn[2]}-${vn[1]}T${vn[4] ?? '00'}:${vn[5] ?? '00'}:00+07:00`);
  // 2027-01-04T06:00 hoặc 2027-01-04 06:00, không có múi giờ
  const local = s.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)$/);
  if (local) return new Date(`${local[1]}T${local[2]}+07:00`);
  return new Date(s);
}

/** @param {Date} d */
export const formatDate = (d) =>
  d.toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
