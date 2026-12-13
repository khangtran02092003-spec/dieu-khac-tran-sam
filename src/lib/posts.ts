import { getCollection } from 'astro:content';

/** Bài đã đăng: không phải bản nháp và đã tới giờ hẹn (bài hẹn giờ tương lai bị ẩn tới lúc đó). */
export async function getPublishedPosts() {
  const now = Date.now();
  return (await getCollection('tin-tuc', ({ data }) => !data.draft && +data.date <= now))
    .sort((a, b) => +b.data.date - +a.data.date);
}
