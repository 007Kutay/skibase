// Günlük kiralama fiyat aralıkları (TL). Her aralığın alt ve üst sınırı aşağıdaki kaynaklardan
// birinde geçen gerçek bir fiyattır; tahmin ya da hesaplanmış değer yoktur.
// Fiyat bulunamayan kalem null bırakılır ve ekranda "fiyat bulunamadı" yazar.
// Fiyatlar dükkâna, ekipman kalitesine ve zirve/şehir konumuna göre değişir.
// Son araştırma: 17.12.2026.

export const RESEARCHED_AT = '17.12.2026';

// Kalem sırası ekrandaki sıradır. set: true olanlar "ana ekipman" seçimidir (biri seçilir).
export const RENTAL_ITEMS = [
  { id: 'skiSet', set: true },
  { id: 'boardSet', set: true },
  { id: 'boots' },
  { id: 'helmet' },
  { id: 'goggles' },
  { id: 'jacket' },
  { id: 'pants' },
  { id: 'gloves' },
];

const r = (min, max = min) => ({ min, max });

export const RENTAL_PRICES = {
  uludag: {
    season: '2026/27',
    prices: { skiSet: r(800, 1800), boardSet: r(800, 2400), boots: null, helmet: r(200, 600), goggles: null, jacket: r(800), pants: r(800), gloves: null },
    note: "Bir işletme kask ve gözlüğü birlikte 600 TL'ye veriyor; gözlüğün ayrı fiyatı bulunamadı.",
    noteEn: 'One shop rents a helmet and goggles together for 600 TL; no separate goggles price was found.',
    sources: [
      { label: 'Gündem Bursa, Aralık 2026 (işletmeci açıklaması)', url: 'https://www.gundembursa.com/haber/uludag-da-kayak-sezonu-icin-geri-sayim-ekipman-ve-konaklama-fiyatlari-belli-oldu-327519.html' },
      { label: 'Doğa ve Gezi, 2026–2027 fiyatları', url: 'https://dogavegezi.com/uludag-kayak-merkezi-fiyatlari/' },
      { label: 'Yolcu360, 2026–2027 fiyatları', url: 'https://yolcu360.com/blog/uludag-kayak-merkezi/' },
    ],
  },
  erciyes: {
    season: '2026/27',
    prices: { skiSet: r(600, 1300), boardSet: r(700, 1300), boots: r(1000), helmet: r(200, 300), goggles: r(200, 300), jacket: r(500), pants: r(500), gloves: r(200, 300) },
    note: "Tam set (takım + kıyafet + kask + gözlük) bir işletmede 2.500 TL.",
    noteEn: 'A full set (gear + clothing + helmet + goggles) costs 2,500 TL at one shop.',
    sources: [
      { label: 'Kayseri Telgraf, Kasım 2026', url: 'https://www.kayseritelgraf.com/erciyeste-ekipman-kiralama-fiyatlari-belli-oldu/10214' },
      { label: 'Kayseri Anadolu Haber, Aralık 2026', url: 'https://www.kayserianadoluhaber.com.tr/erciyes-e-gidecekler-dikkat-iste-bir-gunluk-kar-keyfinin-faturasi/205540' },
    ],
  },
  palandoken: {
    season: '2025/26–2026/27',
    prices: { skiSet: r(500, 800), boardSet: r(650, 1000), boots: r(500), helmet: r(250, 350), goggles: null, jacket: r(250, 400), pants: r(250, 400), gloves: null },
    note: "Bir işletmenin 2026–27 listesinde kask ve gözlük dahil komple set 1.450 TL; gözlüğün ayrı fiyatı bulunamadı.",
    noteEn: "One shop's 2026–27 list has a complete set including helmet and goggles for 1,450 TL; no separate goggles price was found.",
    sources: [
      { label: 'Gezimaris, 2026–2027 (kent merkezli işletme listesi)', url: 'https://gezimaris.com/palandoken-kayak-merkezi/' },
      { label: 'Erzurum Kayak Kiralama fiyat listesi', url: 'https://www.erzskirental.com/' },
      { label: 'Milli İrade, Ocak 2026', url: 'https://www.milliirade.com/erzurum-palandoken-kayak-ekipmani-2026-kiralama-ucretleri' },
      { label: 'Kamp Yerleri, 2025–2026 tarifesi', url: 'https://www.kampyerleri.org/erzurum-palandoken-kayak-merkezi-2026-kayak-kiralama-fiyatlari-palandoken-kayak-merkezi-kayak-kiralama-ucretleri/' },
    ],
  },
  kartalkaya: {
    season: '2026/27',
    prices: { skiSet: r(800, 1900), boardSet: r(800, 1900), boots: r(550), helmet: r(300, 600), goggles: r(300, 600), jacket: r(650, 950), pants: r(650), gloves: null },
    note: "Üst sınırlar “elite” ekipmandır; zirvedeki dükkânlarda fiyatlar daha yüksek olabilir.",
    noteEn: 'Upper limits are “elite” gear; shops at the top of the mountain may charge more.',
    sources: [
      { label: 'PenguenTepe Kayak Evi, 2026–2027 listesi', url: 'https://tur.penguentepe.com/gunubirlik-kayaklar-dahil-kartalkaya-turu' },
      { label: 'HemenKayak, Kartalkaya mağazaları', url: 'https://hemenkayak.com/bolgeler/kartalkaya' },
      { label: 'KayakKiralama.com, Kartalkaya', url: 'https://kayakkiralama.com/kartalkaya-snowboard-kiralama' },
    ],
  },
  sarikamis: {
    season: '2025/26',
    prices: { skiSet: r(800, 1500), boardSet: r(1000, 1500), boots: r(300), helmet: null, goggles: null, jacket: r(200, 500), pants: r(200, 500), gloves: null },
    note: "2026–27 kiralama listesi henüz bulunamadı; 2025–26 fiyatları gösteriliyor.",
    noteEn: 'No 2026–27 rental list was found yet; 2025–26 prices are shown.',
    sources: [
      { label: 'Enuygun, 2026 rehberi', url: 'https://www.enuygun.com/bilgi/sarikamis-kayak-merkezi-rehberi/' },
      { label: 'Seyahat Dergisi, 2026 fiyatları', url: 'https://seyahatdergisi.com/sarikamis-kayak-merkezi-fiyatlari/' },
      { label: 'İstanbul Doğa, 2025–2026 ekipman listesi', url: 'https://www.istanbuldoga.net/Etkinlik_5162.py' },
    ],
  },
  kartepe: {
    season: '2026/27',
    prices: { skiSet: r(1000, 1800), boardSet: r(1000, 1800), boots: r(500, 650), helmet: r(250), goggles: r(250), jacket: r(500), pants: r(500), gloves: null },
    note: "Tek bot fiyatı 2025–26 listesinden.",
    noteEn: 'The boots-only price is from the 2025–26 list.',
    sources: [
      { label: 'Kocaeli Denge, Aralık 2026', url: 'https://www.kocaelidenge.com/haber/29288789/kartepe-kayak-merkezinde-5-gunun-4unde-kar-skipass-fiyatlari-2026-2027' },
      { label: 'Kocaeli TV, 2026 fiyat listesi', url: 'https://www.kocaelitv.com.tr/kartepede-guncel-fiyatlar-ne-durumda' },
      { label: 'Kamp Yerleri, 2025–2026 tarifesi', url: 'https://www.kampyerleri.org/kocaeli-kartepe-kayak-merkezi-2026-kayak-takimi-kiralama-fiyatlari-kartepe-kayak-merkezi-kayak-kiralama-ucretleri/' },
    ],
  },
};

// Seçilen kalemlerin günlük ve toplam fiyat aralığı. Fiyatı bilinmeyen kalemler "missing" listesine girer.
// Bir takım seçiliyse bot zaten takıma dahil olduğu için ayrıca eklenmez.
export function rentalEstimate(resortId, { set = null, extras = [], days = 1 } = {}) {
  const data = RENTAL_PRICES[resortId];
  if (!data) return null;
  const ids = [...(set ? [set] : []), ...extras.filter(id => !(set && id === 'boots'))];
  let min = 0, max = 0;
  const missing = [];
  for (const id of ids) {
    const price = data.prices[id];
    if (!price) { missing.push(id); continue; }
    min += price.min; max += price.max;
  }
  const safeDays = Math.max(1, Math.round(days));
  return { dayMin: min, dayMax: max, totalMin: min * safeDays, totalMax: max * safeDays, missing, items: ids.length - missing.length };
}

// Kullanıcının girdiği satın alma fiyatı, kiralamanın kaçıncı gününde aşılır (en ucuz–en pahalı kiralamaya göre).
export function breakEvenDays(buyPrice, estimate) {
  if (!(buyPrice > 0) || !estimate || estimate.dayMin <= 0) return null;
  return { earliest: Math.ceil(buyPrice / estimate.dayMax), latest: Math.ceil(buyPrice / estimate.dayMin) };
}
