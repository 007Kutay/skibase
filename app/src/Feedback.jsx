import { useState } from 'react';
import { ACTION, SeasonIcon } from './ui.jsx';
import { useI18n } from './i18n.js';
import { CATEGORIES, buildFeedbackPayload, feedbackAvailable, sendFeedback } from './feedbackService.js';

export default function Feedback({ seasonIcon }) {
  const { t } = useI18n();
  const [category, setCategory] = useState('Performans');
  const [rating, setRating] = useState(null);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState('idle');
  const [notice, setNotice] = useState('');
  const availability = feedbackAvailable() ? 'ready' : 'unavailable';

  async function submit(event) {
    event.preventDefault();
    if (state === 'sending' || availability !== 'ready' || website) return;
    const payload = buildFeedbackPayload({ category, rating, message });
    if (!payload) return;
    setState('sending');
    setNotice('');
    try {
      const result = await sendFeedback(payload);
      // notice bir çeviri anahtarı tutar; dil değişince mesaj da değişir.
      if (!result.ok) throw new Error(result.status === 429 ? 'fb.busy' : 'fb.failed');
      setState('success');
      setMessage('');
      setRating(null);
      setNotice('fb.sent');
    } catch (error) {
      setState('error');
      setNotice(error.name === 'TimeoutError' ? 'fb.timeout' : error.message === 'Failed to fetch' ? 'fb.offline' : error.message.startsWith('fb.') ? error.message : 'fb.failed');
    }
  }

  function edit(setter, value) {
    setter(value);
    if (state !== 'sending') { setState('idle'); setNotice(''); }
  }

  return (
    <section className="narrow-page feedback-page" aria-labelledby="feedback-title">
      <header className="page-heading">
        <h1 id="feedback-title">{t('fb.title')}<SeasonIcon icon={seasonIcon}/></h1>
        <p className="muted">{t('fb.subtitle')}</p>
      </header>
      <form className={`feedback-form space-y-5`} onSubmit={submit}>
        <fieldset disabled={state === 'sending'} className="space-y-5">
          <div className="space-y-2">
            <label className="block text-sm font-semibold" htmlFor="category">{t('fb.topic')}</label>
            <select id="category" className="form-input w-full" value={category} onChange={e => edit(setCategory, e.target.value)}>
              {CATEGORIES.map(item => <option key={item} value={item}>{t('fbcat.' + item)}</option>)}
            </select>
          </div>
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold mb-2">{t('fb.rating')} <span className="font-normal muted">{t('fb.optional')}</span></legend>
            <div className="grid grid-cols-5 gap-2">
              {[1,2,3,4,5].map(value => <label key={value} className={`action-button flex items-center justify-center gap-1 cursor-pointer ${rating === value ? 'primary-action' : ''}`}>
                <input className="sr-only" type="radio" name="rating" checked={rating === value} value={value} onChange={() => edit(setRating, value)}/>
                <span>{value}</span>
              </label>)}
            </div>
            <div className="flex justify-between text-xs muted"><span>{t('fb.worst')}</span><span>{t('fb.best')}</span></div>
          </fieldset>
          <div className="space-y-2">
            <label className="block text-sm font-semibold" htmlFor="feedback-message">{t('fb.message')}</label>
            <textarea id="feedback-message" className="form-input w-full min-h-36 resize-y" rows={5} maxLength={800} minLength={10} required value={message} onChange={e => edit(setMessage, e.target.value)} placeholder={t('fb.placeholder')} aria-describedby="feedback-hint"/>
            <div className="flex justify-between gap-2 text-xs muted" id="feedback-hint"><span>{t('fb.hint')}</span><span>{message.length}/800</span></div>
          </div>
          <div className="sr-only" aria-hidden="true"><label htmlFor="feedback-website">{t('fb.website')}</label><input id="feedback-website" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)}/></div>
        </fieldset>
        <div className="privacy-note">
          {t('fb.privacy')}
        </div>
        {availability !== 'ready' && <div className="warning-text" role="status">{t('fb.unavailable')}</div>}
        {notice && <p className={state==='success'?'success-text':'warning-text'} role={state === 'error' ? 'alert' : 'status'}>{t(notice)}</p>}
        <button className={`${ACTION} primary-action w-full sm:w-auto`} type="submit" disabled={availability !== 'ready' || state === 'sending' || message.trim().length < 10}>{state === 'sending' ? t('fb.sending') : t('fb.send')}</button>
      </form>
    </section>
  );
}
