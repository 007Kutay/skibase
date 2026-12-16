import { useState } from 'react';
import { EQUIPMENT_SOURCE, suggestEquipment } from './equipmentCatalog.js';
import { equipmentVisualsFor } from './equipmentVisuals.js';
import './equipmentGuide.css';

function SourceLink({url,children,className=''}) {
  return <a className={'text-link equipment-source-link '+className} href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function CategoryPhoto({photo}) {
  const [failed, setFailed] = useState(false);
  return <figure className="equipment-type-photo">
    <div className="equipment-photo-frame">
      {failed ? <span className="equipment-photo-fallback">Fotoğraf yüklenemedi</span> :
        <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt}
          loading="lazy" decoding="async" onError={()=>setFailed(true)}/>}
    </div>
    <figcaption>
      <strong>Tür örneği</strong>
      <span>Önerilen modelin fotoğrafı değil.</span>
      <span className="equipment-photo-credit">
        <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author} · Kaynak</a>
        {' · '}<a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>
        {' · '}{photo.modified}
      </span>
    </figcaption>
  </figure>;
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

function EquipmentGroup({title,photo,children}) {
  return <section className="catalog-group">
    <h3 className="catalog-group-title">{title}</h3>
    <div className={'equipment-group-body'+(photo ? ' with-photo' : '')}>
      {photo && <CategoryPhoto photo={photo} key={photo.id}/>}
      <div className="equipment-group-content">{children}</div>
    </div>
  </section>;
}

export default function EquipmentGuide({profile}) {
  const guide=suggestEquipment(profile), visuals=equipmentVisualsFor(profile?.sport);
  if(!guide||!visuals) return null;
  return <section className="equipment-guide" aria-labelledby="equipment-heading">
    <header className="equipment-guide-header">
      <div><h2 id="equipment-heading">Ekipman önerileri</h2><p>{EQUIPMENT_SOURCE.name} ürün kataloğu · İnceleme: {EQUIPMENT_SOURCE.reviewedOn.split('-').reverse().join('.')}</p></div>
      <SourceLink url={EQUIPMENT_SOURCE.url}>Kaynak katalog</SourceLink>
    </header>
    <p className="catalog-notice equipment-visual-notice">Görseller ekipman türünü tanıtır. Her önerinin birebir fotoğrafı ve güncel fiyatı ürün bağlantısındadır. Yaş, boy, kilo ve ölçülerin bilinmediği için uygun beden uzmanla doğrulanmalı.</p>
    <EquipmentGroup title={profile.sport==='ski'?'Kayak takımı':'Snowboard'} photo={visuals.main}>
      <Product product={guide.main}/><Product product={guide.alternative}/><Category item={guide.mainCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title="Bot ve bağlama uyumu" photo={visuals.footwear}>
      <Product product={guide.bootExample}/><Category item={guide.footwear}/>
    </EquipmentGroup>
    <EquipmentGroup title="Koruyucu ekipman" photo={visuals.helmet}>
      <Product product={guide.helmet}/><Category item={guide.helmetCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title="Görüş koşulları" photo={visuals.goggles}>
      <p className="muted small equipment-light-note">Cam kategorisi hava ve ışığa göre seçilir; kar tercihi tek başına cam belirlemez.</p>
      {guide.goggles.map(product=><Product key={product.id} product={product}/>)}<Category item={guide.gogglesCategory}/>
    </EquipmentGroup>
    <EquipmentGroup title="Giyim"><Category item={guide.clothing}/></EquipmentGroup>
    <p className="muted small catalog-disclaimer">Bağımsız SkiBase rehberi; Decathlon ile resmi ortaklık veya stok/kiralama entegrasyonu değildir. Fiyat ve bulunabilirlik için ürün sayfasına bak. Bağlamaları yetkili personel ayarlamalıdır. <SourceLink url={EQUIPMENT_SOURCE.guideUrl}>Kayak takımı seçim rehberi</SourceLink></p>
  </section>;
}
