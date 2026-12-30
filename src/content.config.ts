import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { parsePostDate } from './lib/dates.mjs';

// Trang quản trị ghi "" khi chủ web xóa trống một ô: coi như chưa điền, không để hỏng cả lần build
const blank = (v: unknown) => (v === '' || v === null ? undefined : v);

const categorySlugs = [
  'phu-dieu', 'phat-giao', 'bao-tang', 'chan-dung', 'co-dien',
  'mo-hinh', 'xuyen-sang', 'noi-that', 'quan-co', 'mat-na',
] as const;

const tacPham = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tac-pham' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(categorySlugs),
    material: z.preprocess(blank, z.string().optional()),
    size: z.preprocess(blank, z.string().optional()),
    location: z.preprocess(blank, z.string().optional()),
    year: z.preprocess(blank, z.number().optional()),
    featured: z.preprocess(blank, z.boolean().default(false)),
    order: z.preprocess(blank, z.number().default(999)),
    summary: z.preprocess(blank, z.string().optional()),
    images: z.array(z.string()).min(1),
    video: z.preprocess(blank, z.string().optional()),
  }),
});

const tinTuc = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tin-tuc' }),
  schema: z.object({
    title: z.string(),
    date: z.preprocess(parsePostDate, z.date()),
    topic: z.enum(['Kiến thức chất liệu', 'Quy trình', 'Xu hướng', 'Bảo quản', 'Công trình', 'Tin xưởng']),
    excerpt: z.string(),
    cover: z.string(),
    coverAlt: z.preprocess(blank, z.string().default('')),
    draft: z.preprocess(blank, z.boolean().default(false)),
  }),
});

export const collections = { 'tac-pham': tacPham, 'tin-tuc': tinTuc };
