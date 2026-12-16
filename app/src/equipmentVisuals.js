// These are independently licensed examples of EQUIPMENT TYPES, not Decathlon product photos.
// Keep this module in the lazy SkiMatch chunk. Source and license link must remain visible.
const photo = (id, file, author, license, licensePath, alt, width, height) => Object.freeze({
  id, kind: 'category', src: '/equipment/' + id + '.webp',
  source: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replaceAll(' ', '_')),
  author, license, licenseUrl: 'https://creativecommons.org/licenses/' + licensePath + '/',
  alt, width, height, reviewedOn: '2026-12-16', modified: 'WebP, küçültüldü',
});

export const EQUIPMENT_VISUALS = Object.freeze({
  ski: photo('ski', 'Ski-Perspective.jpg', 'Jonathan Thorne', 'CC BY-SA 2.5', 'by-sa/2.5', 'Karda bir çift kayak', 602, 450),
  snowboard: photo('snowboard', 'SnowboardRegular3015.jpg', 'Jan Uthoff', 'CC BY 2.5', 'by/2.5', 'Snowboard üzerinde iki bağlama ve bot', 650, 304),
  skiBoot: photo('ski-boot', 'Lange F7 Ski Boots 25.5 size.jpg', 'David Blaine', 'CC BY 2.0', 'by/2.0', 'Tokalı bir çift alp disiplini kayak botu', 471, 450),
  snowboardBoot: photo('snowboard-boot', 'ThirtyTwo snowboard boot.jpg', 'WillisMoon', 'CC BY 4.0', 'by/4.0', 'Ayar düğmeli snowboard botu', 337, 450),
  helmet: photo('helmet', '2018-01-01 (208) Ski helmet.jpg', 'GT1976', 'CC BY-SA 4.0', 'by-sa/4.0', 'Beyaz kayak kaskı', 600, 450),
  goggles: photo('goggles', 'Scott Ski goggles.jpg', 'Santeri Viinamäki', 'CC BY-SA 4.0', 'by-sa/4.0', 'Kayak gözlüğü ve baş bandı', 600, 450),
});

export function equipmentVisualsFor(sport) {
  if (sport !== 'ski' && sport !== 'snowboard') return null;
  return {
    main: EQUIPMENT_VISUALS[sport],
    footwear: sport === 'ski' ? EQUIPMENT_VISUALS.skiBoot : EQUIPMENT_VISUALS.snowboardBoot,
    helmet: EQUIPMENT_VISUALS.helmet,
    goggles: EQUIPMENT_VISUALS.goggles,
  };
}
