import { readFile, writeFile } from 'node:fs/promises';

const report = JSON.parse(await readFile(new URL('../registration-report.json', import.meta.url), 'utf8'));
const matches = report.filter((row) => !row.error);
const artists = matches.map((row) => ({ id: `registered-${row.id}`, name: row.name, kana: row.name, color: '#333', area: '', tagline: '', followers: '' }));
const events = new Map();
const jst = (date) => new Date(new Date(date).getTime() + 9 * 3600000).toISOString().slice(0, 16);
let multiDay = 0;
for (const row of matches) {
  for (const item of row.events || []) {
    // A multi-day entry can have different performers per day; do not invent a date.
    if (item.endEventDate) { multiDay++; continue; }
    if (!item.displayStageDate || !item.url) continue;
    const stamp = jst(item.displayStageDate);
    const id = `td-${item.id}`;
    if (!events.has(id)) events.set(id, { id, date: stamp.slice(0,10), time: stamp.slice(11) === '00:00' ? null : stamp.slice(11), title: item.title, venue: item.venueName || '会場未定', area: '地域未確認', artistIds: [], ticketSite: 'TicketDive', ticketUrl: `https://ticketdive.com/event/${item.url}`, status: ({applied:'受付中',coming:'受付前',closed:'受付終了'})[item.salesStatus] || '要確認' });
    events.get(id).artistIds.push(`registered-${row.id}`);
  }
}
const snapshot = { artists, events: [...events.values()] };
await writeFile(new URL('../registered-data.js', import.meta.url), `window.REGISTERED_DATA = ${JSON.stringify(snapshot, null, 2)};\n`);
console.log(JSON.stringify({artists: artists.length, events: events.size, skippedMultiDayAssociations: multiDay}));
