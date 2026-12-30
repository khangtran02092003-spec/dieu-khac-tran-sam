// Tìm bài hẹn giờ đã tới giờ nhưng chưa lên web.
// Web build lại sau mỗi commit, nên bài có giờ đăng SAU commit mới nhất là bài chưa lên web.
// Cách này không phụ thuộc lịch chạy của GitHub, nên lịch chạy trễ cũng không bỏ sót bài.
// Dùng bởi .github/workflows/hen-gio-dang-bai.yml. In ra: due=true|false, next=<số giây tới bài kế tiếp>.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { parsePostDate } from '../src/lib/dates.mjs';

const now = Number(process.env.NOW_MS) || Date.now();
const lastBuild = Number(process.env.LAST_COMMIT_MS) || Number(execFileSync('git', ['log', '-1', '--format=%ct'], { encoding: 'utf8' })) * 1000;
const dir = 'src/content/tin-tuc';
const due = [];
let next = Infinity;

for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const fm = readFileSync(`${dir}/${f}`, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) continue;
  const get = (k) => fm[1].match(new RegExp(`^${k}:\\s*['"]?([^'"\\r\\n]+)`, 'm'))?.[1]?.trim();
  if (get('draft') === 'true') continue;
  const t = +parsePostDate(get('date') ?? '');
  if (Number.isNaN(t)) { console.error(`Không đọc được ngày đăng của ${f}`); continue; }
  if (t > now) next = Math.min(next, t - now);
  else if (t > lastBuild) due.push(f);
}

console.error(due.length ? `Bài tới giờ đăng: ${due.join(', ')}` : 'Không có bài nào tới giờ.');
console.log(`due=${due.length > 0}`);
console.log(`next=${next === Infinity ? '' : Math.ceil(next / 1000)}`);
