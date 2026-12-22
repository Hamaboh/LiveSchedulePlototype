// 2026-12-23に手動確認。自動更新は行っていません。
const lp = (id) => `https://livepocket.jp/e/${id}`;
const td = (id) => `https://ticketdive.com/event/${id}`;
const e = (id,date,time,title,venue,area,artist,site,url,status='販売中') => ({id,date,time,title,venue,area,artistIds:[artist],ticketSite:site,ticketUrl:url,status});
window.LIVE_DATA = {
 artists:[{id:'ray',name:'RAY',kana:'レイ',color:'#333',area:'',tagline:'',followers:''},{id:'bellring',name:'BELLRING少女ハート',kana:'ベルリングショウジョハート',color:'#333',area:'',tagline:'',followers:''}],
 events:[
 e('b1','2026-12-24','18:45','BELLRING少女ハート Xmas特別企画「重大発表 MISSION: IMPOSSIBLE」','PATIA神保町店','東京','bellring','LivePocket',lp('brgh261224')),
 e('b2','2026-12-25','19:00','SHINJUKUMARZ 25th Anniversary UNIVERSE企画「Dance party SP」','新宿MARZ','東京','bellring','LivePocket',lp('wltwm')),
 e('b3','2026-12-26','14:00','【昼の部】SALON DE NOIR NOIR TOUR 2026 FINAL 上映会＆銀座ラグジュアリーチェキ会','TCC試写室','東京','bellring','LivePocket',lp('brghnoir1226day')),
 e('b4','2026-12-26','15:55','【夜の部】SALON DE NOIR NOIR TOUR 2026 FINAL 上映会＆銀座ラグジュアリーチェキ会','TCC試写室','東京','bellring','LivePocket',lp('brghnoir1226night')),
 e('b5','2026-12-28','12:00','INFINITY LIVE presents「ASTROTRONIC - GRAND FINALE 2026 #1 -」','下北沢シャングリラ','東京','bellring','TicketDive',td('20261228_day')),
 e('b6','2026-12-31','11:50','大晦日特別企画 BELLRING少女ハート主催「Q/B」','新宿LOFT','東京','bellring','LivePocket',lp('brgh261231')),
 e('b7','2026-12-31','16:30','AQBI DIG - PARTY','新宿MARZ','東京','bellring','LivePocket',lp('aqbidig-party2026')),
 e('b8','2026-12-31','21:45','AQBI DIG - COUNTDOWN','新宿MARZ','東京','bellring','LivePocket',lp('aqbidig-countdown2026')),
 e('b9','2027-01-08','14:00','SABORIRYU','恵比寿リキッドルーム','東京','bellring','TicketDive',td('SABORIRYU2027108')),
 e('r1','2027-01-09','11:30','日ノ目企画 presents “HINOME OF THE YEAR 2027” Day.1','京都FANJ','京都','ray','TicketDive',td('hnmoty2027')),
 e('r2','2027-01-10','11:30','日ノ目企画 presents “HINOME OF THE YEAR 2027” Day.2','京都FANJ','京都','ray','TicketDive',td('hnmoty2027')),
 e('b10','2027-01-10','12:00','Aperture - Goodbye Party!!','GARRET udagawa','東京','bellring','LivePocket',lp('rjenu'),'売切'),
 e('r3','2027-01-11','12:00','RAY ONE-MAN LIVE「光」','京都ROKA','京都','ray','TicketDive',td('20270111Light')),
 e('b11','2027-01-11','18:30','小廻うの新成人記念イベント「サーモンは餃子に入りますか？」','大塚Hearts Next','東京','bellring','LivePocket',lp('brgh270111')),
 e('r4','2027-01-13','18:30','PANIC in the PARTY','浅草VAMPKIN','東京','ray','TicketDive',td('panipa-vampkin-20270113')),
 e('b12','2027-01-14','19:00','～shinjuku loft THE THREE～ 燦然と。','新宿LOFT','東京','bellring','LivePocket',lp('i_8gd'),'販売前'),
 e('b13','2027-01-18','19:25','BELLRING少女ハート 服部つばめ 昭和歌謡リサイタル','代々木Barbara','東京','bellring','LivePocket',lp('brgh270118')),
 e('r5','2027-01-23','11:00','alienation vol.2','Shibuya Milkyway','東京','ray','LivePocket',lp('alienation_vol2')),
 e('b14','2027-02-05','19:00','ENDER YEAHHHz「退屈を終わらせる5番勝負！YEAHHHHH!!」ROUND 2','新宿MARZ','東京','bellring','LivePocket',lp('round2')),
 e('r6','2027-02-13','13:00','もしゅぱ!!（RAYは2部出演）','新宿MARZ','東京','ray','TicketDive',td('moshparty_1')),
 {...e('b15','2027-02-21',null,'きのホ。presents「ホ。フェス2027」DAY2','京都KBSホール','京都','bellring','TicketDive',td('pofes2027_1day_students'),'先行受付中'),tickets:[{site:'TicketDive',url:td('pofes2027_1day_students'),types:['1DAY（一般・学生）']},{site:'TicketDive',url:td('pofes2027_2days'),types:['2DAYS']},{site:'TicketDive',url:td('pofes2027_special'),types:['超応援']}]},
 e('r7','2027-02-26','19:00','ENDER YEAHHHz「退屈を終わらせる5番勝負！YEAHHHHH!!」ROUND 4','新宿MARZ','東京','ray','LivePocket',lp('round4'))
 ]};
