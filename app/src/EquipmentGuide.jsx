import { EQUIPMENT_SOURCE, localized, suggestEquipment } from './equipmentCatalog.js';
import { useI18n } from './i18n.js';
import { equipmentIconsFor } from './equipmentIcons.js';
import './equipmentGuide.css';

function SourceLink({url,children,className=''}) {
  return <a className={'text-link equipment-source-link '+className} href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Product({product:raw}) {
  const { lang, t } = useI18n();
  const product = localized(raw, lang);
  if(!product) return null;
  return <article className="catalog-product equipment-model">
    <div>
      <p className="catalog-type">{product.type}</p>
      <h4>{product.name}</h4>
      <p className="catalog-reason">{product.reason}</p>
      <ul className="catalog-specs" aria-label={t('gear.specs')}>{product.specs.map(spec=><li key={spec}>{spec}</li>)}</ul>
      <p className="catalog-fit">{product.fit}</p>
      <p className="catalog-ref">{t('gear.productNo')}: {product.id}</p>
    </div>
    <SourceLink url={product.url} className="equipment-model-link">{t('gear.productLink')}</SourceLink>
  </article>;
}

function Category({item:raw}) {
  const { lang, t } = useI18n();
  const item = localized(raw, lang);
  return <div className="catalog-category"><div><h4>{item.name}</h4><p>{item.reason}</p></div><SourceLink url={item.url}>{t('gear.models')}</SourceLink></div>;
}

function EquipmentGroup({title,icon,children}) {
  return <section className="catalog-group">
    <h3 className="catalog-group-title"><span className="equipment-icon" aria-hidden="true">{icon}</span>{title}</h3>
    <div className="equipment-group-content">{children}</div>
  </section>;
}

export default function EquipmentGuide({profile}) {
  const { t } = useI18n();
  const guide=suggestEquipment(profile), icons=equipmentIconsFor(profile?.sport);
  if(!guide||!icons) return null;
  return <section className="equipment-guide" aria-labelledby="equipment-heading">
    <header className="equipment-guide-header">
      <div><h2 id="equipment-heading">{t('gear.title')}</h2><p>{t('gear.catalog',{source:EQUIPMENT_SOURCE.name,date:EQUIPMENT_SOURCE.reviewedOn.split('-').reverse().join('.')})}</p></div>
      <SourceLink url={EQUIPMENT_SOURCE.url}>{t('gear.source')}</SourceLink>
    </header>
    <p className="catalog-notice equipment-visual-notice">{t('gear.notice')}</p>
    <EquipmentGroup title={t(profile.sport==='ski'?'gear.ski':'gear.snowboard')} icon={icons.main}>
      <Product product={guide.main}/><Product product={guide.alternative}/><Category item={guide.mainCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title={t('gear.footwear')} icon={icons.footwear}>
      <Product product={guide.bootExample}/><Category item={guide.footwear}/>
    </EquipmentGroup>
    <EquipmentGroup title={t('gear.protection')} icon={icons.protection}>
      <Product product={guide.helmet}/><Category item={guide.helmetCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title={t('gear.goggles')} icon={icons.goggles}>
      <p className="muted small equipment-light-note">{t('gear.lensNote')}</p>
      {guide.goggles.map(product=><Product key={product.id} product={product}/>)}<Category item={guide.gogglesCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title={t('gear.clothing')} icon={icons.clothing}><Category item={guide.clothing}/></EquipmentGroup>
    <p className="muted small catalog-disclaimer">{t('gear.disclaimer')} <SourceLink url={EQUIPMENT_SOURCE.guideUrl}>{t('gear.guide')}</SourceLink></p>
  </section>;
}
