// Yetişkin skipass fiyatları (TL). Her rakam aşağıdaki kaynaklardan birinde geçen gerçek bir fiyattır;
// tahmin ya da hesaplanmış değer yoktur. 2026/27 tarifesi açıklanmamış merkezlerde
// son açıklanan sezonun fiyatı, sezonu belirtilerek gösterilir. Kaynağı bulunamayan merkez listede yoktur.
// Son araştırma: 22.12.2026.

export const SKIPASS_RESEARCHED_AT = '22.12.2026';

const r = (min, max = min) => ({ min, max });

// kind: 'day' = günlük sınırsız kart; 'rides' = çıkış paketi (merkezde günlük kart yok).
export const SKIPASS_PRICES = {
  uludag: {
    season: '2026/27', kind: 'day', price: r(2100, 2500),
    note: 'Online 2.100 TL, gişede 2.500 TL. Sezonluk kart 22.500 TL.',
    noteEn: '2,100 TL online, 2,500 TL at the ticket office. Season pass 22,500 TL.',
    sources: [
      { label: 'PenguenTepe, Uludağ 2026–2027 skipass', url: 'https://www.penguentepe.com/uludag/' },
      { label: 'Bursa Tatil, Uludağ skipass 2026–2027', url: 'https://bursatatil.com/uludag-skipass-fiyatlari/' },
      { label: 'Turizm Günlüğü, Aralık 2026', url: 'https://www.turizmgunlugu.com/2026/12/08/kayak-tatili-fiyatlari-2027-uludag-erciyes-palandoken/' },
    ],
  },
  erciyes: {
    season: '2026/27', kind: 'rides', rides: 14, price: r(1900),
    note: 'Erciyes’te günlük kart yok, çıkış sayısıyla satılıyor. 7 çıkış 1.000 TL, 14 çıkış 1.900 TL, 30 çıkış 3.750 TL.',
    noteEn: 'Erciyes has no day pass; tickets are sold by rides. 7 rides 1,000 TL, 14 rides 1,900 TL, 30 rides 3,750 TL.',
    sources: [
      { label: 'Erciyes Online (Kayseri Erciyes A.Ş. tarifesi)', url: 'https://www.erciyesonline.com/erciyes-skipass-fiyatlari/' },
      { label: 'HemenKayak, Erciyes skipass 2026–2027', url: 'https://hemenkayak.com/blog/erciyes-skipass-fiyatlari-2026-2027' },
    ],
  },
  palandoken: {
    season: '2025/26', kind: 'day', price: r(1300),
    note: '2026/27 tarifesi henüz açıklanmadı; geçen sezonun günlük kart fiyatı.',
    noteEn: 'The 2026/27 tariff has not been announced yet; last season’s day-pass price.',
    sources: [
      { label: 'HemenKayak, Palandöken skipass (son tarife)', url: 'https://hemenkayak.com/blog/palandoken-skipass-fiyatlari-2026-2027' },
      { label: 'Gezimaris, Palandöken 2026–2027', url: 'https://gezimaris.com/palandoken-kayak-merkezi/' },
    ],
  },
  kartalkaya: {
    season: '2025/26', kind: 'day', price: r(1750, 3000),
    note: 'Her otel kendi liftlerini satıyor: Kartal tarafı 1.750 TL, en pahalısı 3.000 TL. 2026/27 için tek bir resmi tarife yayımlanmadı.',
    noteEn: 'Each hotel sells its own lifts: Kartal side 1,750 TL, the most expensive 3,000 TL. No single official 2026/27 tariff has been published.',
    sources: [
      { label: 'Bolu Dağı, Kartalkaya 2026', url: 'https://bolu-dagi.com/blog/kartalkaya-otel-fiyatlari' },
      { label: 'Milli İrade, Kartalkaya 2026', url: 'https://www.milliirade.com/bolu-kartalkaya-kayak-ekipmani-2026-kiralama-ucretleri' },
      { label: 'Türkiye Turizm, Aralık 2026', url: 'https://www.turkiyeturizm.com/kartalkayada-kayak-sezonu-acildi-82386h.htm' },
    ],
  },
  sarikamis: {
    season: '2026/27', kind: 'day', price: r(1300),
    note: 'Günlük sınırsız 1.300 TL, tek çıkış 130 TL, gece kayağı 600 TL.',
    noteEn: 'Unlimited day 1,300 TL, single ride 130 TL, night skiing 600 TL.',
    sources: [
      { label: 'Sarıkamış Dağ A.Ş. bilet fiyatları (resmi)', url: 'https://sarikamisdagas.com.tr/hizmet-bilet-fiyatlari-1.html' },
      { label: 'Net Haber (İHA), Aralık 2026', url: 'https://www.nethaber.com.tr/haber/sarikamis-kayak-merkezi-2026-2027-sezonu-telesiyej-fiyatlari-aciklandi-1057620' },
    ],
  },
  kartepe: {
    season: '2026/27', kind: 'day', price: r(1400, 1700),
    note: 'Resmi tarife henüz açıklanmadı. Geçen sezon 1.400 TL idi; bölgedeki tur işletmeleri yeni sezon için 1.700 TL gösteriyor.',
    noteEn: 'The official tariff is not out yet. Last season it was 1,400 TL; local tour operators show 1,700 TL for the new season.',
    sources: [
      { label: 'Kocaeli Denge, Aralık 2026', url: 'https://www.kocaelidenge.com/haber/29288789/kartepe-kayak-merkezi-fiyatlari-2026-2027-skipass-kac-tl-acildi-mi' },
      { label: 'PenguenTepe, Kartepe 2026', url: 'https://www.penguentepe.com/kartepe-tour/' },
    ],
  },
  ergan: {
    season: '2026/27', kind: 'day', price: r(1200),
    note: 'Sivil skipass 1.200 TL, öğrenci 900 TL, gece kayağı 400 TL.',
    noteEn: 'Standard ski pass 1,200 TL, students 900 TL, night skiing 400 TL.',
    sources: [
      { label: 'Ajans Erzincan, Aralık 2026', url: 'https://www.ajanserzincan.com/ergan-daginda-2026-kayak-sezonu-fiyatlari-belli-oldu' },
      { label: 'Kelkit Vadisi, Aralık 2026', url: 'https://kelkitvadisi.com.tr/haber/15942-erzincan-ergan-dagi-kayak-sezonu-2026-fiyatlari-aciklandi' },
    ],
  },
  davraz: {
    season: '2026/27', kind: 'rides', rides: 10, price: r(1250),
    note: 'Davraz’da çıkış başına satılıyor: tek çıkış 200 TL, 10 çıkış 1.250 TL, 20 çıkış 1.900 TL.',
    noteEn: 'Davraz sells by rides: single ride 200 TL, 10 rides 1,250 TL, 20 rides 1,900 TL.',
    sources: [
      { label: 'Kanal 32, Aralık 2026', url: 'https://www.kanal32.com.tr/davraz-kayak-merkezinde-sezon-acildi-pistler-kar-bekliyor-8466684' },
      { label: 'Haber 32, Aralık 2026', url: 'https://www.haber32.com.tr/davraz-kayak-merkezinde-yeni-sezon-fiyatlari-belli-oldu' },
    ],
  },
  ilgaz: {
    season: '2026/27', kind: 'day', price: r(1600),
    note: 'Yurduntepe tarifesi: günlük sınırsız 1.600 TL, tek biniş 400 TL.',
    noteEn: 'Yurduntepe tariff: unlimited day 1,600 TL, single ride 400 TL.',
    sources: [
      { label: 'Kastamonu Gündem, Kasım 2026 (İl Genel Meclisi)', url: 'https://www.kastamonugundemgazetesi.com/yurduntepe-de-yeni-sezon-tarifesi-belirlendi/131476' },
      { label: 'Takvim, Kasım 2026', url: 'https://www.takvim.com.tr/yasam/2026/11/29/uludagda-kar-yagisi-basladi-kayak-merkezlerinde-yeni-sezon-ucretleri-belli-oldu' },
    ],
  },
  yedikuyular: {
    season: '2026/27', kind: 'rides', rides: 10, price: r(1150),
    note: 'Çıkış başına satılıyor: kayakçı tek çıkış 130 TL, 10 çıkış 1.150 TL, 20 çıkış 1.900 TL.',
    noteEn: 'Sold by rides: single ride 130 TL, 10 rides 1,150 TL, 20 rides 1,900 TL.',
    sources: [
      { label: 'Maraş Manşet, Aralık 2026', url: 'https://www.marasmanset.com/yedikuyular-kayak-merkezinin-guncel-fiyat-tarifesi' },
      { label: 'Doğu Gazetesi, Aralık 2026', url: 'https://www.dogugazetesi.com/2026-2027-kis-tatili-rehberi-turkiyedeki-tum-kayak-merkezlerinin-guncel-fiyatlari-otelleri-ve-ulasim-detaylari' },
    ],
  },
  cambasi: {
    season: '2026/27', kind: 'day', price: r(1200),
    note: 'Geçen sezonun tarifesi korundu: günlük sınırsız 1.200 TL, tek çıkış 250 TL.',
    noteEn: 'Last season’s tariff was kept: unlimited day 1,200 TL, single ride 250 TL.',
    sources: [
      { label: 'Hayat Gazetesi Ordu, Aralık 2026', url: 'https://hayatgazetesiordu.com/haber/29315384/kayakseverlere-mujde' },
      { label: 'Ordu Yeni Dönem, Aralık 2026', url: 'https://www.orduyenidonem.com.tr/cambasi-kayak-merkezinde-yeni-sezon-ucretlerine-zam-yapilmadi' },
    ],
  },
};
