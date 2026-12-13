// Kiểm tra bài hẹn giờ: in "due=true" nếu có bài (không nháp) tới giờ đăng trong cửa sổ vừa qua.
// Dùng bởi .github/workflows/hen-gio-dang-bai.yml để chỉ build lại khi thật sự cần.
import { readdirSync, readFileSync, appendFileSync } from 'node:fs';

const WINDOW_MIN = Number(process.env.WINDOW_MIN || 40); // > chu kỳ cron (30 phút) để không lỡ bài
const now = Date.now();
const from = now - WINDOW_MIN * 60_000;
const dir = 'src/content/tin-tuc';
const due = [];

for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const fm = readFileSync(`${dir}/${f}`, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) continue;
  const get = (k) => fm[1].match(new RegExp(`^${k}:\\s*['"]?([^'"\\r\\n]+)`, 'm'))?.[1]?.trim();
  if (get('draft') === 'true') continue;
  const t = Date.parse(get('date') ?? '');
  if (t > from && t <= now) due.push(f);
}

console.log(due.length ? `Bài tới giờ đăng: ${due.join(', ')}` : 'Không có bài nào tới giờ.');
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `due=${due.length > 0}\n`);
