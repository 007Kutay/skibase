import { observationTimeStatus } from './resortModel.js';

// MGM (Meteoroloji Genel Müdürlüğü) Hadise Kodları Sözlüğü
const mgmHadiseCodes = {
  'A': 'Açık',
  'AB': 'Az Bulutlu',
  'PB': 'Parçalı Bulutlu',
  'CB': 'Çok Bulutlu',
  'HY': 'Hafif Yağmurlu',
  'Y': 'Yağmurlu',
  'KY': 'Kuvvetli Yağmurlu',
  'SY': 'Sağanak Yağışlı',
  'K': 'Kar Yağışlı',
  'HKY': 'Hafif Kar Yağışlı',
  'YKY': 'Yoğun Kar Yağışlı',
  'KKY': 'Karla Karışık Yağmur',
  'S': 'Sisli',
  'SIS': 'Sisli',
  'P': 'Puslu',
  'PUS': 'Puslu',
  'D': 'Dumanlı',
  'GSY': 'Gökgürültülü Sağanak',
  'MSY': 'Mevzi Sağanak',
  'DY': 'Dolu Yağışlı',
  'R': 'Rüzgarlı',
  'KF': 'Kum / Toz Fırtınası',
  'GKR': 'Güneyli Kuvvetli Rüzgar',
  'KKR': 'Kuzeyli Kuvvetli Rüzgar',
  'SCK': 'Sıcak',
  'SGK': 'Soğuk',
  'HHY': 'Hafif Çisenti',
  'KGY': 'Kuvvetli Gökgürültülü',
  'KSY': 'Kuvvetli Sağanak'
};

// Open-Meteo WMO Kodları Sözlüğü
const wmoWeatherCodes = {
  0: 'Açık',
  1: 'Çoğunlukla Açık',
  2: 'Parçalı Bulutlu',
  3: 'Kapalı',
  45: 'Sisli',
  48: 'Kırağılı Sis',
  51: 'Hafif Çisenti',
  53: 'Orta Çisenti',
  55: 'Şiddetli Çisenti',
  56: 'Dondurucu Çisenti',
  57: 'Dondurucu Çisenti',
  61: 'Hafif Yağmur',
  63: 'Orta Yağmur',
  65: 'Şiddetli Yağmur',
  66: 'Dondurucu Yağmur',
  67: 'Dondurucu Yağmur',
  71: 'Hafif Kar',
  73: 'Kar Yağışı',
  75: 'Yoğun Kar',
  77: 'Kar Taneleri',
  80: 'Hafif Sağanak',
  81: 'Orta Sağanak',
  82: 'Şiddetli Sağanak',
  85: 'Hafif Kar Sağanağı',
  86: 'Yoğun Kar Sağanağı',
  95: 'Fırtına',
  96: 'Dolulu Fırtına',
  99: 'Şiddetli Fırtına'
};

// Eksik ölçümler, gerçek sıfır değerinden ayrı tutulur.
export function readNumber(value) {
  if (value == null || (typeof value === 'string' && value.trim() === '') || !['string', 'number'].includes(typeof value)) return null;
  const n = Number(value);
  return Number.isFinite(n) && n !== -9999 ? n : null;
}

function nonnegative(value) {
  const n = readNumber(value);
  return n != null && n >= 0 ? n : null;
}

function formatMeasurement(value) {
  return value == null ? null : value.toFixed(1);
}

function modelTimestamp(time, offset) {
  if (typeof time !== 'string') return null;
  if (/(?:Z|[+-]\d{2}:?\d{2})$/i.test(time)) return time;
  if (typeof offset !== 'number' || !Number.isFinite(offset)) return time;
  const parsed = Date.parse(time + 'Z');
  return Number.isFinite(parsed) ? new Date(parsed - offset * 1000).toISOString() : time;
}

function forecastTemp(value) {
  const n = readNumber(value);
  return n == null ? '—' : Math.round(n);
}

const request = (url, options = {}) =>
  fetch(url, { ...options, signal: AbortSignal.timeout(8000) });

const trDays = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

function getTrDayName(dateString) {
  if (!dateString) return '';
  try {
    const d = new Date(dateString);
    return trDays[d.getDay()] || '';
  } catch {
    return '';
  }
}

/**
 * MGM Günlük Tahmin Servisinden 5 günlük tahmin verisini çeker.
 */
async function fetchMgmForecast(istNo) {
  if (!istNo) return null;
  try {
    const url = `/api-mgm/web/tahminler/gunluk?istno=${istNo}`;
    const response = await request(url, {
      headers: { 'Accept': 'application/json' }
    });
    if (!response.ok) return null;

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) return null;

    const item = data[0];
    // Bazı istasyonların tahmin kaydı yıllardır güncellenmemiş (ör. Kartepe: 2017).
    // İlk tahmin günü dünden eskiyse MGM tahmini yok sayılır, Open-Meteo tahmini kullanılır.
    const firstDay = Date.parse(item?.tarihGun1);
    if (!Number.isFinite(firstDay) || firstDay < Date.now() - 2 * 24 * 60 * 60 * 1000) return null;
    const forecast = [];

    for (let i = 1; i <= 5; i++) {
      const tarih = item[`tarihGun${i}`];
      const enDusuk = item[`enDusukGun${i}`];
      const enYuksek = item[`enYuksekGun${i}`];
      const hadise = item[`hadiseGun${i}`];

      if (tarih) {
        const hadiseTrimmed = hadise ? hadise.trim().toUpperCase() : '';
        forecast.push({
          dayName: getTrDayName(tarih),
          date: tarih,
          minTemp: forecastTemp(enDusuk),
          maxTemp: forecastTemp(enYuksek),
          hadiseCode: hadiseTrimmed,
          description: mgmHadiseCodes[hadiseTrimmed] || hadiseTrimmed || 'Bilinmiyor'
        });
      }
    }

    return forecast.length > 0 ? forecast : null;
  } catch (err) {
    console.warn('MGM tahmin servisi hatası:', err);
    return null;
  }
}

/**
 * Open-Meteo API'sinden hem anlık hem de 7 günlük yedek tahmin çeker.
 */
async function fetchOpenMeteoFallback(lat, lon, elevation) {
  const elevationParam = elevation ? `&elevation=${elevation}` : '';
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}${elevationParam}&current=temperature_2m,wind_speed_10m,weather_code,snow_depth&daily=weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum&timezone=auto`;
  
  const res = await request(url);
  if (!res.ok) throw new Error(`Open-Meteo fallback hatası: ${res.status}`);
  
  const data = await res.json();
  return parseOpenMeteo(data);
}

function parseOpenMeteo(data) {
  const current = data.current;
  const daily = data.daily;
  
  if (!current || (readNumber(current.temperature_2m) == null && readNumber(current.wind_speed_10m) == null)) throw new Error('Open-Meteo anlık veri eksik');
  const windSpeed = nonnegative(current.wind_speed_10m);

  // Parse Open-Meteo 7 daily forecast
  const fallbackForecast = [];
  if (daily && daily.time) {
    for (let i = 1; i < Math.min(daily.time.length, 6); i++) {
      const dateStr = daily.time[i];
      const wCode = daily.weather_code?.[i];
      fallbackForecast.push({
        dayName: getTrDayName(dateStr),
        date: dateStr,
        minTemp: forecastTemp(daily.temperature_2m_min?.[i]),
        maxTemp: forecastTemp(daily.temperature_2m_max?.[i]),
        hadiseCode: wCode == null ? '' : String(wCode),
        description: wmoWeatherCodes[wCode] || 'Bilinmiyor',
        snowfall: nonnegative(daily.snowfall_sum?.[i])
      });
    }
  }

  // MGM servisi Vercel'den ulaşılamadığı için kar kalınlığı Open-Meteo modelinden alınır.
  // Bu bir ölçüm değil, model tahminidir; ekranda ve sıralamada "model" olarak ayrı tutulur.
  const snowMeters = nonnegative(current.snow_depth);
  const snowDepth = snowMeters == null ? null : Math.round(snowMeters * 100);
  return {
    temperature: formatMeasurement(readNumber(current.temperature_2m)),
    windSpeed: formatMeasurement(windSpeed),
    weatherDescription: wmoWeatherCodes[current.weather_code] || 'Bilinmeyen Hava Durumu',
    snowDepth,
    snowDepthText: snowDepth == null ? 'Veri yok' : `${snowDepth} cm`,
    humidity: null,
    dataSource: 'Open-Meteo (Model)',
    forecastSource: 'Open-Meteo',
    snowSource: snowDepth == null ? null : 'Open-Meteo',
    weatherCode: current.weather_code,
    forecast: fallbackForecast,
    liftWarning: windSpeed != null && windSpeed > 40,
    warningMessage: windSpeed != null && windSpeed > 40 ? 'Rüzgar yüksek, liftler kapanabilir' : null,
    lastUpdated: modelTimestamp(current.time, data.utc_offset_seconds)
  };
}

/**
 * Open-Meteo ve MGM servislerini birleştirerek anlık ve 5 günlük tahmin verisini çeker.
 * 
 * @param {number} lat - Enlem
 * @param {number} lon - Boylam
 * @param {number} elevation - Rakım
 * @param {number|string} mgmIstNo - MGM İstasyon Numarası
 * @returns {Promise<Object>} Birleştirilmiş hava durumu ve tahmin verisi
 */
async function getMgmData(lat, lon, elevation, mgmIstNo, modelFallback) {
  // 1. Birincil Kaynak: MGM İstasyon ve Tahmin Servisleri
  if (mgmIstNo) {
    try {
      const sondurumUrl = `/api-mgm/web/sondurumlar?istno=${mgmIstNo}`;
      
      const sondurumRes = await request(sondurumUrl, { headers: { 'Accept': 'application/json' } });

      if (sondurumRes.ok) {
        const data = await sondurumRes.json();
        
        if (Array.isArray(data) && data.length > 0) {
          const station = data[0];
          if (!station || (readNumber(station.sicaklik) == null && nonnegative(station.ruzgarHiz) == null && nonnegative(station.karYukseklik) == null)) throw new Error('MGM anlık veri eksik');
          
          const temperature = formatMeasurement(readNumber(station.sicaklik));
          const windSpeedNum = nonnegative(station.ruzgarHiz);
          const rawWind = formatMeasurement(windSpeedNum);
          const hadiseKodu = String(station.hadiseKodu || '').trim().toUpperCase();
          const weatherDescription = mgmHadiseCodes[hadiseKodu] || (hadiseKodu ? `Hadise: ${hadiseKodu}` : 'Bilinmiyor');

          const snowDepth = nonnegative(station.karYukseklik);
          const snowDepthText = snowDepth == null ? 'Veri yok' : `${snowDepth} cm`;
          const liftWarning = windSpeedNum != null && windSpeedNum > 40;
          const warningMessage = liftWarning ? 'Rüzgar yüksek, liftler kapanabilir' : null;

          // Eğer MGM 5 günlük tahmin başarılı değilse, sadece tahmin için Open-Meteo'yu çağır
          const mgmForecast = await fetchMgmForecast(mgmIstNo);
          let finalForecast = mgmForecast;
          let forecastSource = mgmForecast ? 'MGM' : null;
          if (!finalForecast || finalForecast.length === 0) {
            try {
              const fallback = modelFallback ? await modelFallback() : await fetchOpenMeteoFallback(lat, lon, elevation);
              if (!fallback) throw new Error('Model tahmini yok');
              finalForecast = fallback.forecast;
              forecastSource = fallback.forecast.length ? 'Open-Meteo' : null;
            } catch {
              finalForecast = [];
            }
          }

          return {
            success: true,
            data: {
              temperature: temperature,
              windSpeed: rawWind,
              weatherDescription: weatherDescription,
              snowDepth: snowDepth,
              snowDepthText: snowDepthText,
              humidity: nonnegative(station.nem),
              dataSource: 'MGM İstasyon',
              weatherCode: hadiseKodu,
              snowSource: snowDepth == null ? null : 'MGM',
              forecastSource,
              forecast: finalForecast || [],
              liftWarning: liftWarning,
              warningMessage: warningMessage,
              lastUpdated: station.veriZamani || null
            },
            error: null
          };
        }
      }
    } catch (mgmError) {
      // The model request is independent; a station failure must not delay it.
    }
  }

  return null;
}

// Multiple locations use the documented comma-separated forecast API.
// Keep each response associated with its original resort ID.
export async function getOpenMeteoBatch(resorts) {
  if (!resorts.length) return {};
  const params = new URLSearchParams({
    latitude: resorts.map(r => r.lat).join(','),
    longitude: resorts.map(r => r.lon).join(','),
    elevation: resorts.map(r => r.elevation).join(','),
    current: 'temperature_2m,wind_speed_10m,weather_code,snow_depth',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum',
    timezone: 'Europe/Istanbul',
    forecast_days: '6',
  });
  const response = await request(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!response.ok) throw new Error(`Open-Meteo toplu istek: ${response.status}`);
  const raw = await response.json();
  const list = Array.isArray(raw) ? raw : [raw];
  if (list.length !== resorts.length) throw new Error('Beklenmeyen merkez yanıtı');
  return Object.fromEntries(resorts.flatMap((resort, index) => {
    try { return [[resort.id, parseOpenMeteo(list[index])]]; }
    catch { return []; }
  }));
}

// Kayak istasyonlarının çoğu yalnızca kar ölçer; sıcaklık ve rüzgâr -9999 gelir.
// Eksik alanlar aynı merkezin Open-Meteo model değeriyle doldurulur ve
// `modelFields` ile işaretlenir; ekranda kaynak satırında belirtilir.
// MGM ölçümü 24 saatten eskiyse ya da zamanı yoksa istasyon kullanılmaz, model gösterilir.
export function mergeStationWithModel(station, model, now = Date.now()) {
  if (!model) return station;
  if (observationTimeStatus(station.lastUpdated, now).status !== 'fresh') return model;
  const merged = { ...station };
  const modelFields = [];
  if (merged.temperature == null && model.temperature != null) { merged.temperature = model.temperature; modelFields.push('temperature'); }
  if (merged.windSpeed == null && model.windSpeed != null) {
    merged.windSpeed = model.windSpeed;
    merged.liftWarning = model.liftWarning;
    merged.warningMessage = model.warningMessage;
    modelFields.push('windSpeed');
  }
  const unknown = !merged.weatherDescription || merged.weatherDescription === 'Bilinmiyor';
  if (unknown && model.weatherDescription) {
    merged.weatherDescription = model.weatherDescription;
    merged.weatherCode = model.weatherCode;
    modelFields.push('weatherDescription');
  }
  if (merged.snowDepth == null && model.snowDepth != null) {
    merged.snowDepth = model.snowDepth;
    merged.snowDepthText = model.snowDepthText;
    merged.snowSource = model.snowSource;
    modelFields.push('snowDepth');
  }
  if (modelFields.length) merged.modelFields = modelFields;
  return merged;
}

// Publish model data as soon as it arrives; a slow or failed MGM call never
// blocks the first useful result. Verified station data supersedes the model.
// `previous` holds the data currently on screen, keyed by resort id. A resort
// already showing MGM station data keeps it while this refresh runs; the model
// is only published for it if the new MGM request fails. Otherwise every
// periodic refresh would briefly replace a valid snow reading with "Ölçüm yok".
export async function loadResortWeather(resorts, publish, previous = {}) {
  const preferred = new Set();
  const held = new Set(resorts.filter(r => previous[r.id]?.dataSource === 'MGM İstasyon').map(r => r.id));
  const modelPromise = getOpenMeteoBatch(resorts).catch(() => ({}));
  const modelPublished = modelPromise.then(models => {
    for (const resort of resorts) {
      if (models[resort.id] && !preferred.has(resort.id) && !held.has(resort.id)) {
        publish(resort.id, { success: true, data: models[resort.id], error: null });
      }
    }
    return models;
  });

  await Promise.all(resorts.map(async resort => {
    const mgm = await getMgmData(resort.lat, resort.lon, resort.elevation, resort.mgm_ist_no,
      async () => (await modelPromise)[resort.id]);
    if (mgm?.success) {
      preferred.add(resort.id);
      const model = (await modelPromise)[resort.id];
      const data = mergeStationWithModel(mgm.data, model);
      publish(resort.id, { ...mgm, data });
      return;
    }
    const models = await modelPublished;
    if (models[resort.id]) {
      if (held.has(resort.id)) publish(resort.id, { success: true, data: models[resort.id], error: null });
    } else {
      publish(resort.id, { success: false, data: null, error: 'Hava durumu verisi alınamadı.' });
    }
  }));
  await modelPublished;
}

export async function getWeatherData(lat, lon, elevation, mgmIstNo) {
  const mgm = await getMgmData(lat, lon, elevation, mgmIstNo);
  if (mgm) return mgm;

  // 2. İkincil / Yedek Kaynak: Open-Meteo
  try {
    const fallbackData = await fetchOpenMeteoFallback(lat, lon, elevation);
    return {
      success: true,
      data: fallbackData,
      error: null
    };
  } catch (error) {
    console.error('Tüm hava durumu servisleri başarısız oldu:', error);
    return {
      success: false,
      error: 'Hava durumu verisi alınamadı.',
      data: null
    };
  }
}
