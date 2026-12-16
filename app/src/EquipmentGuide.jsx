import { EQUIPMENT_SOURCE, suggestEquipment } from './equipmentCatalog.js';
import { equipmentIconsFor } from './equipmentIcons.js';
import './equipmentGuide.css';

function SourceLink({url,children,className=''}) {
  return <a className={'text-link equipment-source-link '+className} href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Product({product}) {
  if(!product) return null;
  return <article className="catalog-product equipment-model">
    <div>
      <p className="catalog-type">{product.type}</p>
      <h4>{product.name}</h4>
      <p className="catalog-reason">{product.reason}</p>
      <ul className="catalog-specs" aria-label="Teknik özellikler">{product.specs.map(spec=><li key={spec}>{spec}</li>)}</ul>
      <p className="catalog-fit">{product.fit}</p>
      <p className="catalog-ref">Ürün no: {product.id}</p>
    </div>
    <SourceLink url={product.url} className="equipment-model-link">Ürün fotoğrafı ve güncel fiyat ↗</SourceLink>
  </article>;
}

function Category({item}) {
  return <div className="catalog-category"><div><h4>{item.name}</h4><p>{item.reason}</p></div><SourceLink url={item.url}>Modelleri gör</SourceLink></div>;
}

function EquipmentGroup({title,icon,children}) {
  return <section className="catalog-group">
    <h3 className="catalog-group-title"><span className="equipment-icon" aria-hidden="true">{icon}</span>{title}</h3>
    <div className="equipment-group-content">{children}</div>
  </section>;
}

export default function EquipmentGuide({profile}) {
  const guide=suggestEquipment(profile), icons=equipmentIconsFor(profile?.sport);
  if(!guide||!icons) return null;
  return <section className="equipment-guide" aria-labelledby="equipment-heading">
    <header className="equipment-guide-header">
      <div><h2 id="equipment-heading">Ekipman önerileri</h2><p>{EQUIPMENT_SOURCE.name} ürün kataloğu · İnceleme: {EQUIPMENT_SOURCE.reviewedOn.split('-').reverse().join('.')}</p></div>
      <SourceLink url={EQUIPMENT_SOURCE.url}>Kaynak katalog</SourceLink>
    </header>
    <p className="catalog-notice equipment-visual-notice">Ürünlerin fotoğrafı ve güncel fiyatı Decathlon'daki ürün sayfasında. Yaş, boy, kilo ve ölçülerin bilinmediği için uygun beden uzmanla doğrulanmalı.</p>
    <EquipmentGroup title={profile.sport==='ski'?'Kayak takımı':'Snowboard'} icon={icons.main}>
      <Product product={guide.main}/><Product product={guide.alternative}/><Category item={guide.mainCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title="Bot ve bağlama uyumu" icon={icons.footwear}>
      <Product product={guide.bootExample}/><Category item={guide.footwear}/>
    </EquipmentGroup>
    <EquipmentGroup title="Koruyucu ekipman" icon={icons.protection}>
      <Product product={guide.helmet}/><Category item={guide.helmetCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title="Görüş koşulları" icon={icons.goggles}>
      <p className="muted small equipment-light-note">Cam kategorisi hava ve ışığa göre seçilir; kar tercihi tek başına cam belirlemez.</p>
      {guide.goggles.map(product=><Product key={product.id} product={product}/>)}<Category item={guide.gogglesCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title="Giyim" icon={icons.clothing}><Category item={guide.clothing}/></EquipmentGroup>
    <p className="muted small catalog-disclaimer">Bağımsız SkiBase rehberi; Decathlon ile resmi ortaklık veya stok/kiralama entegrasyonu değildir. Fiyat ve bulunabilirlik için ürün sayfasına bak. Bağlamaları yetkili personel ayarlamalıdır. <SourceLink url={EQUIPMENT_SOURCE.guideUrl}>Kayak takımı seçim rehberi</SourceLink></p>
  </section>;
}
