import { readFile, writeFile } from 'node:fs/promises';

// Snapshot inspection; use modest request pacing and never infer unmatched names.
const rows = JSON.parse(await readFile(new URL('../registrations.json', import.meta.url), 'utf8'));
const report = [];
for (const row of rows.filter((item) => item.site === 'TicketDive')) {
  try {
    const url = new URL(row.url);
    if (url.hostname !== 'ticketdive.com' || !url.pathname.startsWith('/artist/')) throw new Error('Unexpected URL');
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    const match = html.match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s);
    if (!match) throw new Error('Artist data missing');
    const page = JSON.parse(match[1]).props.pageProps.__superjsonProps.json;
    if (page.artist?.name !== row.name) throw new Error(`Name mismatch: ${page.artist?.name}`);
    report.push({ ...row, events: page.artistRelatedEntryNow });
  } catch (error) { report.push({ ...row, error: error.message }); }
  await new Promise((resolve) => setTimeout(resolve, 500));
}
await writeFile(new URL('../registration-report.json', import.meta.url), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ checked: report.length, matched: report.filter((r) => !r.error).length, errors: report.filter((r) => r.error).map(({name,error}) => ({name,error})), events: report.reduce((sum, r) => sum + (r.events?.length || 0), 0) }, null, 2));
