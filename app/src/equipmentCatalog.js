// Curated reference catalogue, not a live retailer feed or rental inventory.
// Only model specifications supported by the linked Decathlon Türkiye pages.
export const EQUIPMENT_SOURCE = {
  name: 'Decathlon Türkiye',
  reviewedOn: '2026-12-16',
  url: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard',
  guideUrl: 'https://www.decathlon.com.tr/c/htp/kayak-takimini-beraber-secelim-mi_642acf15-9786-4999-9f9b-4329bae03f32',
  photoUseTermsUrl: 'https://support.decathlon.com.tr/genel-kosullar',
};

const categories = {
  ski: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/kayak-takimi',
  snowboard: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/snowboard',
  skiBoots: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/kayak-ayakkabisi',
  snowboardBoots: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/snowboard-botu',
  equipment: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/kayak-ve-snowboard-ekipmanlari',
  helmets: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/kayak-ve-snowboard-kasklari',
  goggles: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/kayak-ve-snowboard-gozlukleri',
  clothing: 'https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/kayak-snowboard-kiyafet-ve-giyim',
};
export const EQUIPMENT_PRODUCTS = [
  {
    id:'9002573', name:'Boost 500', type:'Kayak takımı', sport:'ski', levels:['beginner','intermediate'], preferredLevel:'beginner',
    specs:['75 mm bel genişliği','Klasik kavis','Bağlama dahil'], fit:'Boy ve ağırlığa uygun uzunluğu, bot ve bağlama uyumunu uzmanla doğrula.',
    reason:'Kaynak, başlangıç ve orta seviyeye uygun olduğunu belirtiyor. Kontrollü pist sürüşü için bir inceleme örneği.',
    en:{"type": "Ski set", "specs": ["75 mm waist width", "Classic camber", "Bindings included"], "fit": "Check the length for your height and weight, and the boot and binding fit, with a specialist.", "reason": "The source says it suits beginner and intermediate skiers. An example for controlled piste skiing."},
    url:'https://www.decathlon.com.tr/p/kayak-baglamalar-dahil-yesil-boost-500/381673/m9002573',
  },
  {
    id:'9002585', name:'Boost 500 SP (erkek modeli)', type:'Kayak takımı', sport:'ski', levels:['intermediate'], preferredLevel:'intermediate',
    specs:['74 mm bel genişliği','Klasik kavis','Bağlama dahil'], fit:'Model ve uzunluk örnektir; uygun boy ve bağlama ayarını mağazada kontrol ettir.',
    reason:'Orta seviyedeki kullanıcılar ve bakımlı pistte dönüş pratiği için listelenmiş bir model.',
    en:{"name": "Boost 500 SP (men’s model)", "type": "Ski set", "specs": ["74 mm waist width", "Classic camber", "Bindings included"], "fit": "Model and length are examples; have the right length and binding setting checked in store.", "reason": "Listed for intermediate skiers practising turns on groomed pistes."},
    url:'https://www.decathlon.com.tr/p/erkek-kayak-baglamalar-dahil-kirmizi-boost-500-sp/381609/m9002585',
  },
  {
    id:'8915874', name:'Rossignol Hero Elite Multi Turn (erkek modeli)', type:'Kayak takımı', sport:'ski', levels:['advanced'], preferredLevel:'advanced',
    specs:['73 mm bel genişliği','Klasik kavis','Bağlama dahil'], fit:'Performans odaklı bir ürün örneğidir; sürüş tarzı, fiziki ölçüler ve bağlama uyumu profesyonelce kontrol edilmeli.',
    reason:'Ürün sayfasında ileri seviye, yoğun alp kayağı kullanımı için belirtiliyor.',
    en:{"name": "Rossignol Hero Elite Multi Turn (men’s model)", "type": "Ski set", "specs": ["73 mm waist width", "Classic camber", "Bindings included"], "fit": "A performance-oriented example; riding style, body measurements and binding fit should be checked by a professional.", "reason": "The product page lists it for advanced, intensive alpine skiing."},
    url:'https://www.decathlon.com.tr/p/erkek-kayak-baglamalar-dahil-rossignol-hero-elite-multi-turn/358939/c14c1m8915874',
  },
  {
    id:'8996555', name:'SNB 100 (erkek modeli)', type:'Snowboard', sport:'snowboard', levels:['beginner'], preferredLevel:'beginner',
    specs:['Flex 3/10','Düz kavis + rocker'], fit:'Tahta uzunluğu ve genişliğini ağırlığına, boyuna ve bot numarana göre belirle; bağlamayı ayrıca doğrula.',
    reason:'Yumuşak esneklik ve toleranslı kavis yapısı; ürün başlangıç seviyesinde öğrenmeye yönelik.',
    en:{"name": "SNB 100 (men’s model)", "type": "Snowboard", "specs": ["Flex 3/10", "Flat camber + rocker"], "fit": "Choose board length and width for your weight, height and boot size; check the bindings separately.", "reason": "Soft flex and a forgiving profile; the product is aimed at learning as a beginner."},
    url:'https://www.decathlon.com.tr/p/erkek-all-mountain-snowboard-bej-snb-100/309522/c179m8996555',
  },
  {
    id:'8938817', name:'Park & Ride 500', type:'Snowboard', sport:'snowboard', levels:['intermediate','advanced'], preferredLevel:'intermediate',
    specs:['Flex 6/10','Klasik kavis + rocker'], fit:'Uygun tahta boyunu ve bağlama-bot uyumunu mağazada doğrula.',
    reason:'Ürün orta ve ileri seviyeye yönelik; orta sertliğiyle farklı sürüş stillerini destekleyen bir örnek.',
    en:{"type": "Snowboard", "specs": ["Flex 6/10", "Classic camber + rocker"], "fit": "Check the right board length and the binding and boot fit in store.", "reason": "Aimed at intermediate and advanced riders; a medium-stiff example that supports different riding styles."},
    url:'https://www.decathlon.com.tr/p/yetiskin-pist-ve-freeride-snowboard-yesil-park-and-ride-500/306010/c49c1m8938817',
  },
  {
    id:'8881918', name:'Park & Ride 900 Pro', type:'Snowboard', sport:'snowboard', levels:['advanced'], preferredLevel:'advanced',
    specs:['Flex 8/10','Klasik kavis + rocker','Bağlama ayrı'], fit:'Sert bir tahta; yalnızca deneyim, ölçü ve pist kullanım amacına uygunsa değerlendir. Pist dışına çıkma önerisi değildir.',
    reason:'Ürün ileri seviye için tasarlanmış; yüksek sertlik ve tepki hassasiyeti belirtiliyor.',
    en:{"type": "Snowboard", "specs": ["Flex 8/10", "Classic camber + rocker", "Bindings sold separately"], "fit": "A stiff board; consider it only if it matches your experience, size and how you use the pistes. This is not a suggestion to ride off-piste.", "reason": "Designed for advanced riders; high stiffness and a responsive feel are listed."},
    url:'https://www.decathlon.com.tr/p/yetiskin-all-mountain-freeride-backcountry-snowboard-parkandride-900-pro/352050/c1m8881918',
  },
  {
    id:'8543286', name:'PST 500 (yetişkin)', type:'Kask', sport:'both',
    specs:['EN 1077:2007 B (ürün beyanı)','In-Mold yapı'], fit:'Kaskı baş çevrene uygun seç; gözlük ve kask uyumunu dene.',
    reason:'Her seviyede uygun ölçüde kayak/snowboard kaskı değerlendirilmeli.',
    en:{"name": "PST 500 (adult)", "type": "Helmet", "specs": ["EN 1077:2007 B (manufacturer’s declaration)", "In-mould construction"], "fit": "Choose a helmet for your head size; try goggles and helmet together.", "reason": "A correctly sized ski or snowboard helmet is worth considering at every level."},
    url:'https://www.decathlon.com.tr/p/yetiskin-kayak-kaski-siyah-pst-500/302055/c381c383m8543286',
  },
  {
    id:'8757852',name:'G100 S1 (yetişkin)',type:'Gözlük',sport:'both',
    specs:['S1 çift cam','Düşük ışık, kar ve sis'],fit:'Yüz ve kask uyumunu dene; ışık koşullarına göre cam seç.',
    reason:'Karlı, sisli ve düşük ışıklı koşullar için ürün örneği.',
    en:{"name": "G100 S1 (adult)", "type": "Goggles", "specs": ["S1 double lens", "Low light, snow and fog"], "fit": "Try the fit with your face and helmet; choose the lens for the light.", "reason": "An example for snowy, foggy and low-light conditions."},
    url:'https://www.decathlon.com.tr/p/yetiskin-kayak-snowboard-gozlugu-kotu-havalar-siyah-g100-s1/341127/c381c381m8757852',
  },
  {
    id:'8757850',name:'G100 S3',type:'Gözlük',sport:'both',
    specs:['S3 çift cam','Parlak/güneşli koşullar'],fit:'Işık ve görüş değişirse uygun başka camı değerlendir; S3 düşük ışığa uygun değildir.',
    reason:'Parlak havalarda değerlendirilebilecek ürün örneği.',
    en:{"type": "Goggles", "specs": ["S3 double lens", "Bright / sunny conditions"], "fit": "If light and visibility change, consider another lens; S3 is not suitable for low light.", "reason": "An example for bright weather."},
    url:'https://www.decathlon.com.tr/p/yetiskin-cocuk-kayak-snowboard-gozlugu-siyah-g-100-s3/341201/c381c381m8757850',
  },
  {
    id:'8872187',name:'SNB 100 bot (erkek modeli)',type:'Snowboard botu',sport:'snowboard',levels:['beginner'],
    specs:['Flex 3/10','Isıyla şekillendirilen iç bot'],fit:'Ayak ölçüsü ve rahatlığı mağazada denenmeli; bağlama ile uyumu doğrulanmalı.',
    reason:'Başlangıç snowboard kullanıcısı için yumuşak esnekliğe sahip bir model.',
    en:{"name": "SNB 100 boots (men’s model)", "type": "Snowboard boots", "specs": ["Flex 3/10", "Heat-mouldable liner"], "fit": "Try size and comfort in store; check compatibility with the bindings.", "reason": "A soft-flex model for beginner snowboarders."},
    url:'https://www.decathlon.com.tr/p/erkek-snowboard-botu-ayakkabisi-siyah-snb-100/327044/c382c179m8872187',
  },
];

function category(id, name, reason, url, en) {
  return {id,name,reason,url,kind:'category',en};
}

// İngilizce arayüzde ürün ve kategori metinleri `en` alanından gelir; ürün adı ve numarası değişmez.
export function localized(item, lang) {
  return item && lang === 'en' && item.en ? { ...item, ...item.en } : item;
}

export function suggestEquipment(profile) {
  const {sport,level} = profile ?? {};
  if (!['ski','snowboard'].includes(sport) || !['beginner','intermediate','advanced'].includes(level)) return null;
  const main = EQUIPMENT_PRODUCTS.find(p=>p.sport===sport && p.preferredLevel===level);
  const alternative = EQUIPMENT_PRODUCTS.find(p=>p.sport===sport && p.preferredLevel && p.id!==main?.id && p.levels?.includes(level));
  const mainCategory = category(sport, sport==='ski' ? 'Tüm kayak takımları' : 'Tüm snowboard modelleri', 'Farklı ölçü, seviye ve model seçeneklerini karşılaştır.', categories[sport],
    { name: sport==='ski' ? 'All ski sets' : 'All snowboards', reason: 'Compare different sizes, levels and models.' });
  const footwear=category(sport+'-boot',sport==='ski'?'Kayak botları':'Snowboard botları ve bağlamalar',
    sport==='ski' ? 'Ayak genişliği, ayak uzunluğu, bağlama uyumu ve esneklik birlikte değerlendirilir.' : 'Bu kaynak kategorisi bot ve bazı bağlama modellerini içerir; ikisinin ölçü ve uyumu birlikte kontrol edilir.',
    sport==='ski'?categories.skiBoots:categories.snowboardBoots,
    sport==='ski' ? { name:'Ski boots', reason:'Foot width and length, binding fit and flex are assessed together.' }
      : { name:'Snowboard boots and bindings', reason:'This source category includes boots and some bindings; check their size and fit together.' });
  const bootExample = sport==='snowboard' && level==='beginner' ? EQUIPMENT_PRODUCTS.find(p=>p.id==='8872187') : null;
  return {
    main, alternative, mainCategory, footwear, bootExample,
    helmet: EQUIPMENT_PRODUCTS.find(p=>p.id==='8543286'),
    helmetCategory: category('helmets','Tüm kasklar','Baş çevrene uygun ölçü ve koruma sınıfını kontrol et.',categories.helmets,{name:'All helmets',reason:'Check the right size for your head and the protection class.'}),
    goggles: EQUIPMENT_PRODUCTS.filter(p=>p.type==='Gözlük'),
    gogglesCategory: category('goggles','Tüm kayak gözlükleri','Hava ve ışık koşulları değiştikçe uygun lensi değerlendir.',categories.goggles,{name:'All ski goggles',reason:'Consider the right lens as weather and light change.'}),
    clothing: category('clothing','Kayak ve snowboard giyimi','Termal içlik, dış katman, pantolon, eldiven ve çorapları hava koşullarına ve rahatlığa göre seç.',categories.clothing,{name:'Ski and snowboard clothing',reason:'Choose base layers, outer layers, trousers, gloves and socks for the weather and your comfort.'}),
  };
}

export const RETAIL_CATEGORIES = [
  {name:'Kayak ve snowboard ekipmanları',url:categories.equipment},
  {name:'Kasklar',url:categories.helmets},
  {name:'Gözlükler',url:categories.goggles},
  {name:'Giyim',url:categories.clothing},
];
