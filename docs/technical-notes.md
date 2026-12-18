# SkiBase technical notes

🇬🇧 English · [🇹🇷 Türkçe](teknik-notlar.md)

The details behind the short sections of the README. Last updated: 16 December 2026.

## Weather data

- **Sources:** Open-Meteo returns all resorts in a single multi-location request ([docs](https://open-meteo.com/en/docs)). The MGM (Turkish State Meteorological Service) station request is made separately for each resort. Model data is shown without waiting for MGM. If MGM responds, the station reading replaces the model value.
- **Refresh:** Data is cached in the tab session for at most one hour and refreshed every 10 minutes. If MGM data is already on screen, a refresh does not overwrite it with model data. If the new MGM request fails, the app falls back to model data.
- **Snow depth:** Open-Meteo `snow_depth` (model, metres → cm) is shown as "Model estimate". It is used only when the MGM station has no reading. Until 17 December 2026 the MGM proxy (`[...path].js`) matched only one path segment on Vercel and returned 404, so production never showed MGM data; it is now a single `api/mgm.js` with an allow-list of MGM paths. An MGM daily forecast whose first day is more than two days old (the Kartepe station's dates from 2017) is ignored.
- **Snow reading validity** (`resortModel.js`, `snowReading`):
  - The source must be MGM.
  - The timestamp must include a time zone.
  - The reading must not be older than 24 hours or more than 10 minutes in the future.
  - An invalid reading is shown with its reason ("Older than 24 hours", "Future-dated data", "Time zone unclear").
  - A real 0 cm is a valid value.
- **Wind warning:** Shown above 40 km/h. It is not proof that lifts are open or closed.

## SkiMatch ranking

- **Pistes for my level:** Uses the reference share of the piste colour that matches your level.
- **Long piste network:** 40% level share, 60% relative piste length.
- **Lots of snow:** 40% level share, 60% relative snow depth. Applied only when every resort has current snow data of the same kind (all MGM readings or all model estimates); otherwise the ranking uses level only and the screen says so.
- **Ties:** Resorts with the same score get "Another resort has the same score" added to their reason.

The sport changes the gear suggestions, not the ranking. The weights are simple rules chosen for the MVP; they are not a safety or suitability score.

## Equipment catalogue

`app/src/equipmentCatalog.js` contains products reviewed by hand on the Decathlon Türkiye website:
- 3 ski and 3 snowboard level matches
- 1 beginner boot
- 1 helmet
- goggles for 2 different light conditions

Every product has its product number, specifications and source link, in Turkish and English. Last reviewed on 16 December 2026. Prices and stock are not copied. Decathlon catalogue photos have no reuse licence, so equipment groups are shown with icons; the product photo is on the linked product page. When the catalogue is updated, product numbers, specifications and level matches must be checked again.

## Languages (TR / EN)

- `app/src/i18n.js` holds the Turkish and English dictionaries with matching keys. A test checks that both languages have the same keys and placeholders.
- The language comes from the `?lang=` URL parameter first, then the choice saved in the browser (`localStorage`, key `skibase-lang`), and falls back to Turkish.
- Turkish text that comes from data sources (MGM and Open-Meteo weather descriptions, day names, rental items) is translated with a phrase table. Anything without a translation is shown as it is.
- Percentages follow each language: `%45` in Turkish, `45%` in English.
- Feedback categories are shown in the chosen language but are always sent to the e-mail in Turkish.

## New Year theme

- `app/src/season.js` turns the theme on from 15 December to 15 January, using the Istanbul date. Outside that window nothing changes.
- The banner can be closed; it stays closed for the browser session (`sessionStorage`).
- The falling snow is decorative (`aria-hidden`). It stops when the device asks for reduced motion and is hidden on small screens.

## Rental prices

`app/src/rentalPrices.js` holds a daily price range per resort and item. Both ends of every range are prices published by a rental shop or in local news (sources are listed in the file and in the app). Items with no published price are `null`, shown as "no price found" and left out of the total. Buying prices are not stored: the user types the price from the shop, and the app works out between which rental days buying pays off. Last researched: 17 December 2026.

## Feedback

The form sends only the topic, an optional rating and the message to Web3Forms. No name, e-mail, IP or device data is added. The success message appears only when Web3Forms returns `success: true`. If the access key is empty, the form says it is "not connected yet" and blocks sending.

## Performance

- The latin and latin-ext subsets of the font are preloaded from `app/public/fonts`. This took the layout shift (CLS) caused by the font swap on mobile from 0.118 to 0.
- SkiMatch, the resort detail and the feedback form are separate code chunks. MapLibre loads only when "Open map" is pressed.
- Method and results: [planlama/isbirligi/reviews/SKB-101-claude.md](../planlama/isbirligi/reviews/SKB-101-claude.md) (Turkish)

## Piste and operator sources

Piste data is not verified, so each resort links to the operator's own pages (`resorts.json` → `piste_sources`). The links were checked on 16 December 2026.

## Photos

Resort photos come from Wikimedia Commons. They were resized and converted to WebP; derivatives of CC BY-SA photos keep the same licence.

| Resort | Photographer | Licence | Taken |
| --- | --- | --- | --- |
| Uludağ | Deryoshii123 | CC BY-SA 4.0 | 2018 |
| Erciyes | Hmyr2021 | CC BY-SA 4.0 | 2018 |
| Palandöken | Zeynel Cebeci | CC BY-SA 4.0 | 2015 |
| Kartalkaya | Ozge Utan | CC BY 2.0 | 2011 |
| Sarıkamış | Gürsoy Solmaz | CC BY-SA 4.0 | 2020 |
| Kartepe | Kocaeligönüllüsü | CC BY-SA 4.0 | 2011 |
| Saklıkent | Dogukansahil | CC BY-SA 4.0 | 2020 |
| Hesarek | 12Bingol12 | CC BY-SA 4.0 | 2021 |
| Nemrut | Herbert Frank | CC BY 2.0 | 2018 |
| Kümbet | Zeynel Cebeci | CC BY-SA 4.0 | 2019 |
| Zigana | Hamdigumus | CC0 | 2014 |
| Davraz | Isparta (Turkish Wikipedia) | Public domain | 2006 |
| Bozdağ | ggfahri | CC BY-SA 3.0 | — |
| Yedikuyular | Zkarapatlak | CC BY-SA 4.0 | 2023 |
| Ilgaz | Berna Dede | CC BY-SA 4.0 | 2019 |
| Akdağ | BerkeKat | CC BY-SA 4.0 | 2025 |

Source pages are listed in the app and in the [design guide](../planlama/AI_SLOP_TASARIM_REHBERI.md) (Turkish).

## Development process

Project rules are in [AGENTS.md](../AGENTS.md); the task history is in [planlama/isbirligi](../planlama/isbirligi/README.md) and the GitHub issues (both in Turkish).
