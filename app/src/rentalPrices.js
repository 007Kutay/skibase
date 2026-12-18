// Günlük kiralama fiyat aralıkları (TL). Her aralığın alt ve üst sınırı aşağıdaki kaynaklardan
// birinde geçen gerçek bir fiyattır; tahmin ya da hesaplanmış değer yoktur.
// Fiyat bulunamayan kalem null bırakılır ve ekranda "fiyat bulunamadı" yazar.
// Fiyatlar dükkâna, ekipman kalitesine ve zirve/şehir konumuna göre değişir.
// Son araştırma: 18.12.2026.

export const RESEARCHED_AT = '18.12.2026';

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
      { label: 'Milli İrade, Ocak 2026 (2026 kiralama ücretleri)', url: 'https://www.milliirade.com/erzurum-palandoken-kayak-ekipmani-2026-kiralama-ucretleri' },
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
  ergan: {
    season: '2026/27',
    prices: { skiSet: r(1000), boardSet: r(1100), boots: r(350), helmet: r(300), goggles: r(250), jacket: r(400), pants: r(400), gloves: null },
    note: "Kayak + bot 1.000 TL; baton ayrıca 150 TL. Snowboard takımı = tahta 750 TL + bot 350 TL (resmi tarifede ayrı ayrı).",
    noteEn: 'Skis + boots 1,000 TL; poles are 150 TL extra. Snowboard set = board 750 TL + boots 350 TL (listed separately in the official tariff).',
    sources: [
      { label: 'Erzincan Net, Aralık 2026 (resmi tarife)', url: 'https://www.erzincannet.com/ergan-daginda-2026-gondol-kayak-ve-ekipman-ucretleri-belli-oldu-iste-fiyat-listesi' },
      { label: 'Doğu Gazetesi, Aralık 2026', url: 'https://www.dogugazetesi.com/erganda-kayak-uludagin-yari-fiyatina' },
      { label: 'Kelkit Vadisi, Aralık 2026', url: 'https://kelkitvadisi.com.tr/haber/15942-erzincan-ergan-dagi-kayak-sezonu-2026-fiyatlari-aciklandi' },
    ],
  },
  davraz: {
    season: '2025/26',
    prices: { skiSet: r(400, 1000), boardSet: r(500, 1000), boots: null, helmet: null, goggles: null, jacket: r(200, 300), pants: r(200, 300), gloves: null },
    note: "2026–27 kiralama listesi henüz yok. Şehirdeki dükkânlar dağdakilerden ucuz; bir işletmede mont + pantolon takımı 750 TL.",
    noteEn: 'No 2026–27 rental list yet. Shops in the city are cheaper than on the mountain; one shop rents jacket + trousers for 750 TL.',
    sources: [
      { label: 'Milli İrade, Ocak 2026 (2026 kiralama ücretleri)', url: 'https://www.milliirade.com/isparta-davraz-kayak-ekipmani-2026-kiralama-ucretleri' },
      { label: 'Yolcu360, 2026 fiyatları', url: 'https://yolcu360.com/blog/davraz-kayak-merkezi-isparta/' },
      { label: 'Demokrat Gazetesi, 2026 (geçen sezon ortalaması)', url: 'https://www.demokrat32.com/isparta-davraz-kayak-merkezi-ne-zaman-acilacak-davraz-kayak-merkezi-giris-fiyatlari-ne-kadar' },
    ],
  },
  ilgaz: {
    season: '2025/26',
    prices: { skiSet: r(600, 1500), boardSet: r(700, 1500), boots: null, helmet: r(300), goggles: null, jacket: r(800), pants: r(800), gloves: null },
    note: "Üst sınır Yurduntepe kayak odasının tarifesi; tam kıyafet takımı orada 1.200 TL. 2026–27 listesi henüz yok.",
    noteEn: 'The upper limit is the Yurduntepe ski room tariff, where a full clothing set is 1,200 TL. No 2026–27 list yet.',
    sources: [
      { label: 'Eleman.net, Yurduntepe 2026 kiralama fiyatları', url: 'https://www.eleman.net/is-rehberi/maaslar-ve-ucretler/ilgaz-yurduntepe-kayak-merkezi-fiyatlari-h19317' },
      { label: 'Kastamonu İstiklal, 2026', url: 'https://www.kastamonuistiklal.com/kastamonu-yurduntepede-kayak-keyfinin-maliyeti-ne-kadar' },
      { label: 'Yolcu360, Ilgaz 2026 fiyatları', url: 'https://yolcu360.com/blog/ilgaz-kayak-merkezi/' },
    ],
  },
  yedikuyular: {
    season: '2026/27',
    prices: { skiSet: r(750), boardSet: r(850), boots: null, helmet: r(150), goggles: r(150), jacket: r(450), pants: r(450), gloves: r(150) },
    note: "Mont + pantolon takımı 800 TL. Tesis Kahramanmaraş Büyükşehir Belediyesi işletmesi.",
    noteEn: 'Jacket + trousers together cost 800 TL. Run by Kahramanmaraş Metropolitan Municipality.',
    sources: [
      { label: 'Maraş Manşet, Aralık 2026 (2026–27 tarifesi)', url: 'https://www.marasmanset.com/yedikuyular-kayak-merkezinin-guncel-fiyat-tarifesi' },
      { label: 'Maraş Bugün, Aralık 2026', url: 'https://www.marasbugun.com.tr/kahramanmarasta-kayak-yapmak-isteyenler-dikkat-iste-yedikuyularin-guncel-fiyat-listesi' },
    ],
  },
  cambasi: {
    season: '2025/26',
    prices: { skiSet: r(1000), boardSet: r(1200, 1250), boots: r(600), helmet: null, goggles: null, jacket: null, pants: r(400), gloves: null },
    note: "2026–27'de skipass ücretlerine zam yapılmadı; kiralama tarifesi henüz açıklanmadı. Salopet + mont 600 TL.",
    noteEn: 'Ski pass prices were not raised for 2026–27; the rental tariff has not been announced yet. Bib trousers + jacket 600 TL.',
    sources: [
      { label: 'Kamp Yerleri, Çambaşı 2026 fiyatları', url: 'https://www.kampyerleri.org/ordu-cambasi-kayak-merkezi-2026-skipass-fiyatlari-cambasi-kayak-merkezi-2026-ucretleri/' },
      { label: 'Gezgin Sitesi, Çambaşı 2026', url: 'https://gezginsitesi.com/ordu-cambasi-kayak-merkezi-fiyatlari-otelleri-nerede-iletisim/' },
      { label: 'Ünye Kent, Aralık 2026 (skipass)', url: 'https://unyekent.com/haber/cambasi-kayak-merkezinde-skipass-fiyatlarina-zam-yapilmadi-74088' },
    ],
  },
  akdag: {
    season: '2025/26',
    prices: { skiSet: r(400), boardSet: r(400), boots: null, helmet: null, goggles: null, jacket: r(200), pants: r(200), gloves: null },
    note: "Önceki sezonun tarifesi; 2026–27 kiralama ücretleri henüz açıklanmadı.",
    noteEn: "Last season's tariff; 2026–27 rental prices have not been announced yet.",
    sources: [
      { label: 'Samsun Gazetesi, Aralık 2026', url: 'https://www.samsungazetesi.com/samsunda-akdag-kayak-merkezinin-ucretleri-merak-konusu' },
      { label: 'Gerçek Taraf, Aralık 2026', url: 'https://www.gercektaraf.com.tr/ladik-akdag-kayak-merkezi-ne-zaman-acilacak-otobus-saatleri-ve-fiyatlar' },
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
