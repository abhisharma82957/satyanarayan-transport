import fs from 'node:fs';
import path from 'node:path';
export function posts() { return fs.readdirSync(path.join(process.cwd(), 'content/blog')).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content/blog', f), 'utf8'))).sort((a, b) => b.date.localeCompare(a.date)); }
