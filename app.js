const { artists, events, sources, updatedAt } = window.LIVE_DATA;
const app = document.querySelector('#app');
const eventTemplate = document.querySelector('#event-card-template');
const areas = ['すべて', ...new Set(events.map((event) => event.area))];
const formatter = new Intl.DateTimeFormat('ja-JP', { month: 'numeric', day: 'numeric', weekday: 'short' });

const getArtist = (id) => artists.find((artist) => artist.id === id);
const eventDate = (event) => new Date(`${event.date}T${event.time}:00`);
const route = () => location.hash.replace(/^#\/?/, '') || '/';
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);

function dateParts(event) {
  const date = eventDate(event);
  return { month: `${date.getMonth() + 1}月`, day: `${date.getDate()}`, weekday: ['日', '月', '火', '水', '木', '金', '土'][date.getDay()] };
}

function createEventCard(event, compact = false) {
  const fragment = eventTemplate.content.cloneNode(true);
  const card = fragment.querySelector('.event-card');
  const parts = dateParts(event);
  card.dataset.eventId = event.id;
  card.classList.toggle('compact', compact);
  card.querySelector('.event-date').innerHTML = `<span class="month">${parts.month}</span><strong>${parts.day}</strong><span class="weekday">(${parts.weekday})</span>`;
  card.querySelector('.event-meta').innerHTML = `<span class="status ${event.status === '残りわずか' ? 'limited' : ''}">${escapeHtml(event.status)}</span><span>${event.time} 開演</span>`;
  card.querySelector('.event-title').textContent = event.title;
  card.querySelector('.event-venue').textContent = `${event.area} · ${event.venue}`;
  const artistList = card.querySelector('.event-artists');
  event.artistIds.forEach((artistId) => {
    const artist = getArtist(artistId);
    const link = document.createElement('a');
    link.href = `#/artists/${artist.id}`;
    link.textContent = artist.name;
    link.style.setProperty('--artist-color', artist.color);
    artistList.append(link);
  });
  const destinations = event.tickets || [{ site: event.ticketSite, url: event.ticketUrl, types: [] }];
  const grouped = new Map();
  destinations.forEach(({ site, url, types = [] }) => {
    if (!grouped.has(url)) grouped.set(url, { sites: new Set(), types: new Set() });
    const group = grouped.get(url);
    group.sites.add(site);
    types.forEach((type) => group.types.add(type));
  });
  grouped.forEach((group, url) => {
    const link = document.createElement('a');
    const names = [...group.types].join('・');
    const sites = [...group.sites].join('・');
    link.className = 'ticket-button';
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = grouped.size > 1 && names ? `${names} (${sites})` : `チケット購入 (${sites})`;
    link.setAttribute('aria-label', `${event.title} の${names || 'チケット'}を${sites}で開く（新しいタブ）`);
    card.querySelector('.ticket-links').append(link);
  });
  return fragment;
}

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <p class="eyebrow">LIVE SCHEDULE DIRECTORY</p>
      <h1>好きなアイドルの<br><em>次のライブ</em>を、すぐに。</h1>
      <p class="hero-copy">インディーズアイドルの出演情報を、アーティストごとに。<br>チケット購入まで迷わない、ライブ予定のための場所。</p>
      <a class="hero-link" href="#artists">アーティストから探す <span>→</span></a>
      <div class="hero-stat"><strong>${artists.length}</strong><span>ARTISTS</span><strong>${events.length}</strong><span>UPCOMING<br>SHOWS</span></div>
    </section>
    <aside class="data-note"><strong>掲載対象と更新状況</strong><p>${sources.map((source) => `${escapeHtml(source.name)}（${source.status === 'partial' ? '一部掲載' : '連携準備中'}）`).join(' / ')}</p><p>最終取得 ${escapeHtml(new Date(updatedAt).toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' }))}（日本時間）。掲載は一部です。日時や販売状況は各販売ページでご確認ください。</p></aside>
    <section class="controls-section" aria-label="ライブの絞り込み">
      <div class="controls-heading"><p class="eyebrow">UPCOMING LIVE</p><h2>これからのライブ</h2></div>
      <label class="search-field"><span class="visually-hidden">イベント名、アーティスト名、会場で検索</span><input id="search" type="search" placeholder="イベント名、アーティスト、会場で検索" autocomplete="off"></label>
      <div class="filter-row" id="area-filters">${areas.map((area, index) => `<button class="filter ${index === 0 ? 'selected' : ''}" data-area="${area}" type="button">${area}</button>`).join('')}</div>
    </section>
    <section class="schedule-section"><p id="result-count" class="result-count"></p><div id="event-list" class="event-list"></div><p id="empty-state" class="empty-state" hidden>条件に合うライブが見つかりませんでした。<br>検索条件を変えてみてください。</p></section>
    <section class="artist-strip"><div><p class="eyebrow">ARTISTS</p><h2>アーティストから<br>スケジュールを見る。</h2><a class="text-link" href="#artists">全アーティストを見る <span>→</span></a></div><div class="artist-orbs">${artists.slice(0, 5).map((artist, index) => `<a href="#/artists/${artist.id}" class="artist-orb orb-${index}" style="--artist-color:${artist.color}" aria-label="${artist.name}"><span>${artist.name.slice(0, 1)}</span></a>`).join('')}</div></section>
  `;
  const input = document.querySelector('#search');
  let selectedArea = 'すべて';
  const update = () => {
    const query = input.value.trim().toLocaleLowerCase('ja');
    const matched = events.filter((event) => {
      const words = [event.title, event.venue, event.area, event.ticketSite, ...(event.tickets || []).map((ticket) => `${ticket.site} ${(ticket.types || []).join(' ')}`), ...event.artistIds.map((id) => `${getArtist(id).name} ${getArtist(id).kana}`)].join(' ').toLocaleLowerCase('ja');
      return (selectedArea === 'すべて' || event.area === selectedArea) && words.includes(query);
    });
    const list = document.querySelector('#event-list');
    list.replaceChildren(...matched.map((event) => createEventCard(event)));
    document.querySelector('#result-count').textContent = `${matched.length}件のライブ予定`;
    document.querySelector('#empty-state').hidden = matched.length !== 0;
  };
  input.addEventListener('input', update);
  document.querySelector('#area-filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-area]');
    if (!button) return;
    selectedArea = button.dataset.area;
    document.querySelectorAll('[data-area]').forEach((item) => item.classList.toggle('selected', item === button));
    update();
  });
  update();
}

function renderArtists() {
  app.innerHTML = `<section class="page-heading"><p class="eyebrow">ARTIST DIRECTORY</p><h1>アーティストを探す。</h1><p>気になるグループを選ぶと、出演予定とチケット購入先をまとめて確認できます。</p></section><section class="artist-grid">${artists.map((artist) => { const count = events.filter((event) => event.artistIds.includes(artist.id)).length; return `<a class="artist-card" href="#/artists/${artist.id}" style="--artist-color:${artist.color}"><div class="artist-mark">${escapeHtml(artist.name.slice(0, 1))}</div><div><p>${escapeHtml(artist.area)} · UPCOMING ${count}</p><h2>${escapeHtml(artist.name)}</h2><span>${escapeHtml(artist.tagline)}</span></div><b aria-hidden="true">→</b></a>`; }).join('')}</section>`;
}

function renderArtist(artistId) {
  const artist = getArtist(artistId);
  if (!artist) { location.hash = '#/'; return; }
  const artistEvents = events.filter((event) => event.artistIds.includes(artist.id));
  app.innerHTML = `<a class="back-link" href="#artists">← アーティスト一覧へ</a><section class="artist-profile" style="--artist-color:${artist.color}"><div class="profile-mark">${escapeHtml(artist.name.slice(0, 1))}</div><div><p class="eyebrow">${escapeHtml(artist.area)} BASED · ${escapeHtml(artist.kana)}</p><h1>${escapeHtml(artist.name)}</h1><p>${escapeHtml(artist.tagline)}</p></div></section><section class="artist-schedule"><div class="section-title"><div><p class="eyebrow">LIVE SCHEDULE</p><h2>${escapeHtml(artist.name)} のライブ予定</h2></div><span>${artistEvents.length} SHOWS</span></div><div class="event-list">${artistEvents.map((event) => { const wrapper = document.createElement('div'); wrapper.append(createEventCard(event)); return wrapper.innerHTML; }).join('')}</div></section><aside class="data-note"><strong>掲載情報について</strong><p>掲載は一部です。最新の公演情報や販売状況はチケット販売ページでご確認ください。</p></aside>`;
}

function render() {
  const currentRoute = route();
  if (currentRoute === '/' || currentRoute === '') renderHome();
  else if (currentRoute === 'artists') renderArtists();
  else if (currentRoute.startsWith('artists/')) renderArtist(currentRoute.split('/')[1]);
  else renderHome();
  app.focus({ preventScroll: true });
}

const dialog = document.querySelector('#notice-dialog');
document.querySelector('#notice-button').addEventListener('click', () => { dialog.showModal(); document.querySelector('#notice-button').setAttribute('aria-expanded', 'true'); });
dialog.addEventListener('close', () => document.querySelector('#notice-button').setAttribute('aria-expanded', 'false'));
dialog.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => dialog.close()));
window.addEventListener('hashchange', render);
render();
