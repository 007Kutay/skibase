import { useCallback, useEffect, useRef, useState } from 'react';
import { ACTION } from './ui.jsx';

const CATEGORIES = ['Performans', 'Tasarım ve kullanım', 'Hatalı veri', 'Yeni özellik', 'Diğer'];

export default function Feedback() {
  const [category, setCategory] = useState('Performans');
  const [rating, setRating] = useState(null);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [availability, setAvailability] = useState('checking');
  const [state, setState] = useState('idle');
  const [notice, setNotice] = useState('');
  const requestId = useRef(null);
  const check = useCallback(async signal => {
    setAvailability('checking');
    try {
      const response = await fetch('/api/feedback', { signal: signal ?? AbortSignal.timeout(5000), cache: 'no-store' });
      const data = await response.json();
      setAvailability(response.ok && data.available === true ? 'ready' : 'unavailable');
    } catch {
      if (!signal?.aborted) setAvailability('unavailable');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    const timer = setTimeout(() => setAvailability(prev => prev === 'checking' ? 'unavailable' : prev), 6100);
    check(controller.signal);
    return () => { clearTimeout(timeout); clearTimeout(timer); controller.abort(); };
  }, [check]);

  async function submit(event) {
    event.preventDefault();
    if (state === 'sending' || availability !== 'ready' || message.trim().length < 10) return;
    requestId.current ??= crypto.randomUUID();
    setState('sending');
    setNotice('');
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestId: requestId.current, category, rating, message: message.trim(), website }),
        signal: AbortSignal.timeout(10000),
      });
      const result = await response.json();
      if (!response.ok || result.saved !== true) {
        if (response.status === 503) setAvailability('unavailable');
        throw new Error(response.status === 429 ? 'Şu anda çok fazla geri bildirim alınıyor. Biraz sonra yeniden dene.' : 'Geri bildirim kaydedilemedi. Metnin korunuyor; tekrar deneyebilirsin.');
      }
      setState('success');
      setMessage('');
      setRating(null);
      requestId.current = null;
      setNotice('Teşekkürler! Geri bildirimin kaydedildi.');
    } catch (error) {
      setState('error');
      setNotice(error.name === 'TimeoutError' ? 'Sunucu yanıtı gecikti. Metnin korunuyor; tekrar deneyebilirsin.' : error.message === 'Failed to fetch' ? 'Bağlantı kurulamadı. Metnin korunuyor.' : error instanceof SyntaxError ? 'Sunucudan geçerli bir yanıt alınamadı. Metnin korunuyor.' : error.message);
    }
  }

  function edit(setter, value) {
    setter(value);
    requestId.current = null;
    if (state !== 'sending') { setState('idle'); setNotice(''); }
  }

  return (
    <section className="narrow-page feedback-page" aria-labelledby="feedback-title">
      <header className="page-heading">
        <h1 id="feedback-title">Anonim geri bildirim</h1>
        <p className="muted">Hata, performans, tasarım veya yeni özellik önerilerini ilet.</p>
      </header>
      <form className={`feedback-form space-y-5`} onSubmit={submit}>
        <fieldset disabled={state === 'sending'} className="space-y-5">
          <div className="space-y-2">
            <label className="block text-sm font-semibold" htmlFor="category">Konu</label>
            <select id="category" className="form-input w-full" value={category} onChange={e => edit(setCategory, e.target.value)}>
              {CATEGORIES.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold mb-2">Genel deneyimin <span className="font-normal muted">(isteğe bağlı)</span></legend>
            <div className="grid grid-cols-5 gap-2">
              {[1,2,3,4,5].map(value => <label key={value} className={`action-button flex items-center justify-center gap-1 cursor-pointer ${rating === value ? 'primary-action' : ''}`}>
                <input className="sr-only" type="radio" name="rating" checked={rating === value} value={value} onChange={() => edit(setRating, value)}/>
                <span>{value}</span>
              </label>)}
            </div>
            <div className="flex justify-between text-xs muted"><span>Çok kötü</span><span>Çok iyi</span></div>
          </fieldset>
          <div className="space-y-2">
            <label className="block text-sm font-semibold" htmlFor="feedback-message">Geri bildirimin</label>
            <textarea id="feedback-message" className="form-input w-full min-h-36 resize-y" rows={5} maxLength={800} minLength={10} required value={message} onChange={e => edit(setMessage, e.target.value)} placeholder="Örn. Hava durumu kartlarının daha hızlı yüklenmesini isterim." aria-describedby="feedback-hint"/>
            <div className="flex justify-between gap-2 text-xs muted" id="feedback-hint"><span>En az 10 karakter. Kişisel bilgi yazma.</span><span>{message.length}/800</span></div>
          </div>
          <div className="sr-only" aria-hidden="true"><label htmlFor="feedback-website">Web sitesi</label><input id="feedback-website" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)}/></div>
        </fieldset>
        <div className="privacy-note">
          Ad, e-posta veya hesap bilgisi istemiyoruz. Geri bildirim kaydına IP adresi ya da tarayıcı bilgisi eklenmez; barındırma sağlayıcıları teknik erişim günlükleri tutabilir.
        </div>
        {availability !== 'ready' && <div className="warning-text" role="status">
          {availability === 'checking' ? 'Geri bildirim servisi kontrol ediliyor…' : 'Geri bildirim servisi şu anda kayıt kabul etmiyor. Mesajın gönderilmedi.'}
          {availability === 'unavailable' && <button type="button" className="ml-2 underline" onClick={() => check()}>Yeniden kontrol et</button>}
        </div>}
        {notice && <p className={state==='success'?'success-text':'warning-text'} role={state === 'error' ? 'alert' : 'status'}>{notice}</p>}
        <button className={`${ACTION} primary-action w-full sm:w-auto`} type="submit" disabled={availability !== 'ready' || state === 'sending' || message.trim().length < 10}>{state === 'sending' ? 'Gönderiliyor…' : 'Anonim olarak gönder'}</button>
      </form>
    </section>
  );
}
