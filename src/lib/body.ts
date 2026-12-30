import { resolveImage } from './img';

/**
 * Ảnh chèn giữa bài viết (/uploads/abc.jpg) được đổi sang bản đã nén, giống ảnh bìa.
 * Ảnh không có bản nén thì giữ nguyên.
 */
export function optimizeBody(html = ''): string {
  return html.replace(/<img\b[^>]*?\bsrc="(\/uploads\/[^"]+)"[^>]*>/g, (tag, src: string) => {
    let ref = src.replace(/&amp;/g, '&');
    try { ref = decodeURIComponent(ref); } catch { /* giữ nguyên */ }
    const r = resolveImage(ref);
    if (!r.srcset) return tag;
    const size = r.width && r.height ? ` width="${r.width}" height="${r.height}"` : '';
    return tag.replace(`src="${src}"`, `src="${r.src}" srcset="${r.srcset}" sizes="(max-width: 720px) 100vw, 66ch"${size} loading="lazy" decoding="async"`);
  });
}
