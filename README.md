<div align="center">

# ❄️ SkiBase

**🎄 2027 season edition · Happy New Year! 🎆**

A web app for people heading to the slopes who don't know which resort suits their level or which gear to pick. It shows the weather and snow data for 26 ski resorts in 25 Turkish provinces, from Uludağ and Erciyes to Ergan, Davraz and Nemrut, with its source and time, then suggests resorts and gear for your level.

**[🎿 Open SkiBase](https://skibase-cyan.vercel.app/?lang=en)** · [Türkçe sürüm](https://skibase-cyan.vercel.app)

🇬🇧 English · [🇹🇷 Türkçe README](README.tr.md)

</div>

![Resorts: comparing two resorts side by side and opening the resort detail](docs/img/resorts-en.gif)

## ✨ What it does

- 🏔️ **Resorts:** Temperature, snow depth and wind for 26 resorts side by side, with a search box for resort or province. Every row says where the data comes from and what time it belongs to. Pick two or more resorts and compare them in one table. Open a resort for a 5-day forecast with expected snowfall, piste information, links to the operator's own pages and a rental calculator: tick the items you need and get the daily and total price range; enter a shop price to see when buying pays off.
- 🎿 **SkiMatch:** Choose your level (beginner, intermediate, advanced), your sport (ski, snowboard) and your priority. Resorts are ranked accordingly, and every place in the ranking comes with its reason. Below that are gear examples for your level from the Decathlon Türkiye catalogue, with links to the product pages.
- 💌 **Feedback:** An anonymous form that asks for no name or e-mail. Messages reach the developer's inbox through Web3Forms.
- 🌍 **Turkish / English:** The TR/EN switch in the top right changes the whole interface, including weather descriptions and gear suggestions. The choice is remembered in the browser, and `?lang=en` opens the app straight in English.
- 🎆 **New Year theme:** From 15 December to 15 January (Istanbul time) a dismissible "Happy New Year" banner, falling snow and emoji headings appear. The snow stops when reduced motion is on and is hidden on phones.

![SkiMatch: resort ranking and gear suggestions for a beginner skier](docs/img/skimatch-en.gif)

## 🌨️ How it treats the data

- **Weather:** Temperature and wind come from the Open-Meteo model. When an MGM (Turkish State Meteorological Service) station can be reached, its reading is used and the source line says "MGM station".
- **Snow:** Snow depth comes from the MGM station at each resort (every resort in the app has one; MGM lists ski-resort stations in 34 provinces, and the app includes those that currently report snow). If a station has no reading, the Open-Meteo model value is shown instead and labelled "Model estimate". Measured and modelled values are never mixed in one ranking. Data older than 24 hours, dated in the future or with an unclear time zone is left out and shown with the reason.
- **Coverage:** Weather and snow are live for all 26 resorts. Piste data, rental prices and photos have been researched for six of them (Uludağ, Erciyes, Palandöken, Kartalkaya, Sarıkamış, Kartepe); the others say "not added yet" and SkiMatch ranks only resorts with a known piste mix.
- **Pistes:** Piste lengths and difficulty shares are reference data and have not been confirmed as current by the operators. Open/closed pistes and lift status are not shown; the app links to the operator's page instead.
- **Rental prices:** Daily price ranges for each item (ski set, snowboard set, boots, helmet, goggles, jacket, trousers, gloves) come from local news and rental shops' own lists for the 2026/27 season (2025/26 where no newer list exists), with the sources linked under each calculator. Items without a published price are shown as "no price found" and left out of the total. Nothing is estimated.
- **Gear:** Prices and stock are not copied. Product photos and current prices are on Decathlon's product pages. SkiBase is not an official Decathlon tool.

## 🛠️ Getting started

Requires Node.js 20.19, or 22.12 and later.

```bash
git clone https://github.com/007Kutay/skibase.git
cd skibase/app
npm ci
npm run dev      # http://localhost:5173
```

Tests and production build:

```bash
npm test
npm run build
```

The app lives in `app/`, and Vercel's Root Directory is set to `app`. Browsers can't call MGM directly, so development uses a Vite proxy and production uses the `app/api/mgm` serverless function. No secret keys are needed. The Web3Forms access key is public by design and sits in `app/src/feedbackService.js`.

## 🧰 Built with

React 19, Vite, Tailwind CSS 4, MapLibre GL (resort location map, loaded on demand), Open-Meteo, MGM, Web3Forms, Vercel.

## 📁 Files

| Path | What's inside |
| --- | --- |
| `app/src/Explore.jsx` | Resorts screen and comparison |
| `app/src/SkiMatch.jsx`, `EquipmentGuide.jsx` | Level-based suggestions and gear |
| `app/src/resortModel.js` | Ranking and data validity rules |
| `app/src/weatherService.js` | MGM and Open-Meteo connection |
| `app/src/equipmentCatalog.js` | Reviewed Decathlon Türkiye product list (TR + EN) |
| `app/src/i18n.js` | Turkish and English text |
| `app/src/season.js` | New Year theme dates |
| `app/tests/` | Automated tests |
| `docs/` | Screen recordings (GIF) and technical notes |

More detail: [docs/technical-notes.md](docs/technical-notes.md)

## 📜 Licence

The code is [MIT](LICENSE) licensed. Resort photos come from Wikimedia Commons; each photographer and CC licence is listed in the app under "Photo credits and sources". The Plus Jakarta Sans font is used under the [SIL Open Font License](app/public/fonts/OFL.txt).

<div align="center">

⛷️ Have a snowy 2027 on the slopes! ❄️

</div>
