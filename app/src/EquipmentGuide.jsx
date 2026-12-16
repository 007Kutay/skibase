import { EQUIPMENT_SOURCE, suggestEquipment } from './equipmentCatalog.js';

function SourceLink({url,children}) {
  return <a className="text-link equipment-source-link" href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
}
function Product({product}) {
  if(!product) return null;
  return <article className="catalog-product">
    <div>
      <p className="catalog-type">{product.type}</p>
      <h3>{product.name}</h3>
      <p className="catalog-reason">{product.reason}</p>
      <ul className="catalog-specs" aria-label="Teknik özellikler">{product.specs.map(spec=><li key={spec}>{spec}</li>)}</ul>
      <p className="catalog-fit">{product.fit}</p>
      <p className="catalog-ref">Referans: {product.id}</p>
    </div>
    <SourceLink url={product.url}>Ürünü ve güncel fiyatı gör</SourceLink>
  </article>;
}
function Category({item}) {
  return <div className="catalog-category"><div><h3>{item.name}</h3><p>{item.reason}</p></div><SourceLink url={item.url}>Modelleri gör</SourceLink></div>;
}
export default function EquipmentGuide({profile}) {
  const guide=suggestEquipment(profile);
  if(!guide) return null;
  return <section className="equipment-guide" aria-labelledby="equipment-heading">
    <header className="equipment-guide-header">
      <div><h2 id="equipment-heading">Ekipman önerileri</h2><p>{EQUIPMENT_SOURCE.name} ürün kataloğu · İnceleme: {EQUIPMENT_SOURCE.reviewedOn.split('-').reverse().join('.')}</p></div>
      <SourceLink url={EQUIPMENT_SOURCE.url}>Kaynak katalog</SourceLink>
    </header>
    <p className="catalog-notice">Ürünler seçtiğin spor ve seviye için örnektir. Yaş, boy, kilo, ayak ölçüsü ve sürüş tarzı bilinmediği için kesin beden veya model uyumu önerilmez.</p>
    <div className="catalog-group"><h3 className="catalog-group-title">{profile.sport==='ski'?'Kayak takımı':'Snowboard'}</h3>
      <Product product={guide.main}/><Product product={guide.alternative}/><Category item={guide.mainCategory}/>
    </div>
    <div className="catalog-group"><h3 className="catalog-group-title">Bot ve bağlama uyumu</h3><Product product={guide.bootExample}/><Category item={guide.footwear}/></div>
    <div className="catalog-group"><h3 className="catalog-group-title">Koruyucu ekipman</h3><Product product={guide.helmet}/><Category item={guide.helmetCategory}/></div>
    <div className="catalog-group"><h3 className="catalog-group-title">Görüş koşulları</h3><p className="muted small">Cam kategorisi hava ve ışığa göre seçilir; kar tercihi tek başına cam belirlemez.</p>{guide.goggles.map(product=><Product key={product.id} product={product}/>)}<Category item={guide.gogglesCategory}/></div>
    <div className="catalog-group"><h3 className="catalog-group-title">Giyim</h3><Category item={guide.clothing}/></div>
    <p className="muted small catalog-disclaimer">Bağımsız SkiBase rehberi; Decathlon ile resmi ortaklık veya stok/kiralama entegrasyonu değildir. Fiyat ve bulunabilirlik için ürün sayfasına bak. Bağlamaları yetkili personel ayarlamalıdır. <SourceLink url={EQUIPMENT_SOURCE.guideUrl}>Kayak takımı seçim rehberi</SourceLink></p>
  </section>;
}
