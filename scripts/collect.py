#!/usr/bin/env python3
"""Collect public TicketDive homepage events into the static site dataset."""
import hashlib, html, json, re, sys, urllib.request
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES = json.loads((ROOT / 'sources.json').read_text())

def walk(value):
    if isinstance(value, dict):
        if all(key in value for key in ('url', 'title', 'displayStageDate', 'performers', 'venueName')):
            yield value
        for child in value.values():
            yield from walk(child)
    elif isinstance(value, list):
        for child in value:
            yield from walk(child)

def ticketdive(page):
    match = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', page, re.S)
    if not match:
        raise ValueError('TicketDive のデータが見つかりません')
    for item in walk(json.loads(match.group(1))):
        if not re.fullmatch(r'[\w-]+', item['url']):
            continue
        # The homepage includes theater and other genres. Only include identifiable idol events.
        if not re.search(r'HEROINES|SiSTER|YORU-FES|TENRIN|夜光性|アイドル|iLiFE|IDOL', item['title'], re.I):
            continue
        date = datetime.fromisoformat(item['displayStageDate'].replace('Z', '+00:00')).astimezone(timezone(timedelta(hours=9)))
        yield {'id': 'ticketdive-' + item['url'], 'date': date.strftime('%Y-%m-%d'), 'time': date.strftime('%H:%M'), 'title': html.unescape(item['title']), 'venue': item['venueName'], 'area': '未分類', 'names': [p['name'] for p in item['performers'] if p.get('name')], 'ticketSite': 'TicketDive', 'ticketUrl': 'https://ticketdive.com/event/' + item['url'], 'status': '販売状況は要確認'}

def main():
    if len(sys.argv) > 1:
        page = Path(sys.argv[1]).read_text()
    else:
        request = urllib.request.Request('https://ticketdive.com/', headers={'User-Agent': 'Mozilla/5.0 (compatible; LiveSchedulePrototype/1.0)'})
        with urllib.request.urlopen(request, timeout=30) as response:
            page = response.read().decode('utf-8')
    records = list(ticketdive(page))
    if not records:
        raise ValueError('対象公演が取得できなかったため、既存データを維持します')
    artists = {}
    for event in records:
        event['artistIds'] = []
        for name in event.pop('names'):
            name = name.strip()
            if not name: continue
            artist_id = hashlib.sha256(name.encode()).hexdigest()[:16]
            artists[artist_id] = {'id': artist_id, 'name': name, 'kana': '', 'area': '地域未設定', 'tagline': '', 'followers': '', 'color': '#8b5cf6'}
            event['artistIds'].append(artist_id)
    records.sort(key=lambda x: (x['date'], x['time']))
    data = {'artists': list(artists.values()), 'events': records, 'sources': SOURCES, 'updatedAt': datetime.now(timezone.utc).isoformat()}
    (ROOT / 'data.js').write_text('window.LIVE_DATA = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n')
    print(f"{len(records)} events, {len(artists)} artists")

if __name__ == '__main__':
    main()
