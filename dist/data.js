/*
 * 将来の収集基盤との境界:
 * この配列を /api/events のJSONレスポンスに置き換えるだけで UI を維持できます。
 * ticketUrl は収集元の正規URL、artistIds は出演者を正規化した内部IDを想定しています。
 */
window.LIVE_DATA = {
  artists: [
    { id: 'lilac', name: 'LILAC NOTE', kana: 'ライラックノート', color: '#8b5cf6', tagline: '日常に、少しだけ魔法を。', area: '東京', followers: '12.4K' },
    { id: 'sunny', name: 'SUNNY PARADE', kana: 'サニーパレード', color: '#ff6b45', tagline: 'まっすぐなポップチューン。', area: '東京', followers: '8.6K' },
    { id: 'melt', name: 'melt planet', kana: 'メルトプラネット', color: '#14b8a6', tagline: '溶け合うエレクトロ・ポップ。', area: '大阪', followers: '6.9K' },
    { id: 'soda', name: 'SODA POPS', kana: 'ソーダポップス', color: '#0ea5e9', tagline: '炭酸みたいに弾ける、4人組。', area: '名古屋', followers: '5.2K' },
    { id: 'velvet', name: 'VELVET MOON', kana: 'ベルベットムーン', color: '#db2777', tagline: '深夜のためのドリームポップ。', area: '東京', followers: '9.1K' },
    { id: 'peach', name: 'PEACH CLUB', kana: 'ピーチクラブ', color: '#f472b6', tagline: 'カラフルで、ちょっと変。', area: '福岡', followers: '3.8K' }
  ],
  events: [
    { id: 'e1', date: '2026-12-12', time: '18:30', title: 'LILAC NOTE one-man "afterglow"', venue: '渋谷 WWW X', area: '東京', ticketSite: 'LivePocket', ticketUrl: 'https://t.livepocket.jp/', artistIds: ['lilac'], status: '発売中' },
    { id: 'e2', date: '2026-12-13', time: '12:00', title: 'IDOL CIRCUS vol.18', venue: '下北沢 ADRIFT', area: '東京', ticketSite: 'TIGET', ticketUrl: 'https://tiget.net/', artistIds: ['sunny', 'lilac', 'peach'], status: '発売中' },
    { id: 'e3', date: '2026-12-14', time: '19:00', title: 'melt planet presents "COMET TRAIL"', venue: '心斎橋 CONPASS', area: '大阪', ticketSite: 'e+', ticketUrl: 'https://eplus.jp/', artistIds: ['melt', 'velvet'], status: '発売中' },
    { id: 'e4', date: '2026-12-18', time: '18:45', title: 'SODA POPS 定期公演 #09', venue: '名古屋 RAD HALL', area: '名古屋', tickets: [{ site: 'TicketDive', url: 'https://t-dv.com/?demo=s', types: ['Sチケット'] }, { site: 'TicketDive', url: 'https://t-dv.com/?demo=general', types: ['一般チケット'] }], artistIds: ['soda'], status: '発売中' },
    { id: 'e5', date: '2026-12-20', time: '13:30', title: 'WEEKEND POP MARKET', venue: 'Spotify O-nest', area: '東京', ticketSite: 'LivePocket', ticketUrl: 'https://t.livepocket.jp/', artistIds: ['sunny', 'velvet', 'peach'], status: '残りわずか' },
    { id: 'e6', date: '2026-12-23', time: '18:30', title: 'LILAC NOTE × SODA POPS 2MAN LIVE', venue: '新宿 MARZ', area: '東京', ticketSite: 'TIGET', ticketUrl: 'https://tiget.net/', artistIds: ['lilac', 'soda'], status: '発売中' },
    { id: 'e7', date: '2026-12-24', time: '17:30', title: 'Christmas Candy Party', venue: '福岡 BEAT STATION', area: '福岡', ticketSite: 'TicketDive', ticketUrl: 'https://t-dv.com/', artistIds: ['peach'], status: '発売中' },
    { id: 'e8', date: '2026-12-27', time: '14:00', title: 'YEAR END IDOL FES 2026', venue: 'WOMB LIVE', area: '東京', ticketSite: 'e+', ticketUrl: 'https://eplus.jp/', artistIds: ['lilac', 'sunny', 'melt', 'soda', 'velvet'], status: '発売中' },
    { id: 'e9', date: '2027-01-10', time: '18:00', title: 'VELVET MOON 月夜のワンマン', venue: '恵比寿 LIQUIDROOM', area: '東京', ticketSite: 'LivePocket', ticketUrl: 'https://t.livepocket.jp/', artistIds: ['velvet'], status: '先行受付中' },
    { id: 'e10', date: '2027-01-17', time: '13:00', title: 'NEW YEAR POP 2027', venue: '梅田 BananaHall', area: '大阪', ticketSite: 'TicketDive', ticketUrl: 'https://t-dv.com/', artistIds: ['melt', 'soda'], status: '発売中' }
  ]
};
