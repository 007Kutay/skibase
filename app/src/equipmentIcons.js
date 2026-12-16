// Ekipman gruplarını tanıtan simgeler. Ürün fotoğrafı yerine kullanılır: Decathlon katalog
// fotoğrafları için yeniden kullanım izni yok; ürünün kendi fotoğrafı ürün bağlantısında.
// Simgeler dekoratiftir (aria-hidden); anlam her zaman yanındaki başlık metnindedir.
export const EQUIPMENT_ICONS = Object.freeze({
  ski: '🎿',
  snowboard: '🏂',
  footwear: '🥾',
  protection: '🛡️',
  goggles: '🥽',
  clothing: '🧥',
});

export function equipmentIconsFor(sport) {
  if (sport !== 'ski' && sport !== 'snowboard') return null;
  return {
    main: EQUIPMENT_ICONS[sport],
    footwear: EQUIPMENT_ICONS.footwear,
    protection: EQUIPMENT_ICONS.protection,
    goggles: EQUIPMENT_ICONS.goggles,
    clothing: EQUIPMENT_ICONS.clothing,
  };
}
