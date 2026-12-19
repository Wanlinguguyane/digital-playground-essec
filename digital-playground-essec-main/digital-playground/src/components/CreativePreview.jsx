import { feed, copy } from '../data/session4.js';

const THEMES = {
  core: { bg: 'linear-gradient(150deg, #1c2a4a 0%, #0f1830 100%)', accent: '#ff8a3d', label: null },
  festive: { bg: 'linear-gradient(150deg, #6b1530 0%, #2a0a18 100%)', accent: '#f6c768', label: 'Year-end' },
  sale: { bg: 'linear-gradient(150deg, #0f5b52 0%, #072a27 100%)', accent: '#ffd166', label: 'Mid-year sale' },
};

const OFFERS = {
  none: null,
  launch: { en: 'Launch week −20%', id: 'Minggu peluncuran −20%', ja: '発売週 20%オフ', th: 'สัปดาห์เปิดตัว ลด 20%' },
  case: { en: 'Free case · ends 30 June', id: 'Gratis case · s/d 30 Juni', ja: 'ケース無料・6月30日まで', th: 'แถมเคสฟรี · ถึง 30 มิ.ย.' },
};

function Buds({ colour }) {
  const fill = colour === 'sand' ? '#d9c3a0' : '#3a3f4b';
  const shade = colour === 'sand' ? '#b89f78' : '#23262e';
  return (
    <svg viewBox="0 0 200 120" className="buds" aria-hidden="true">
      <ellipse cx="100" cy="104" rx="70" ry="8" fill="rgba(0,0,0,.35)" />
      <rect x="40" y="40" width="120" height="58" rx="29" fill={shade} />
      <rect x="40" y="34" width="120" height="58" rx="29" fill={fill} />
      <line x1="46" y1="58" x2="154" y2="58" stroke={shade} strokeWidth="2" />
      <circle cx="100" cy="76" r="3" fill={shade} />
    </svg>
  );
}

export default function CreativePreview({ market, lang, product, offer, theme }) {
  const m = feed.markets[market];
  const t = THEMES[theme];
  const c = copy[lang];
  const inStock = feed.stock[market][product];
  const price = m.currency(m.prices[product]);
  const offerText = OFFERS[offer]?.[lang];

  return (
    <div className="creative" style={{ background: t.bg }} aria-label="Simulated ad preview">
      <div className="creative-top">
        <span className="creative-brand">LUMO</span>
        {t.label && <span className="creative-theme" style={{ color: t.accent }}>{t.label}</span>}
      </div>
      <Buds colour={product} />
      <p className="creative-headline" lang={lang}>{c.headline}</p>
      <p className="creative-product">{feed.products[product]}</p>
      <p className="creative-price">
        <span>{c.from}</span> {price}
      </p>
      {offerText && (
        <p className="creative-offer" style={{ background: t.accent }} lang={lang}>
          {offerText}
        </p>
      )}
      <div className="creative-foot">
        <span className="creative-cta" style={{ borderColor: t.accent }} lang={lang}>{c.cta}</span>
        <span className="creative-store">{m.store}</span>
      </div>
      {!inStock && (
        <div className="creative-alert" role="alert">
          Feed alert: {feed.products[product]} is out of stock in {m.name}
        </div>
      )}
    </div>
  );
}

export function FeedTable() {
  const rows = Object.entries(feed.markets);
  return (
    <div className="feed">
      <p className="col-label">Product feed (simulated)</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Market</th>
            <th scope="col">Price</th>
            <th scope="col">Graphite</th>
            <th scope="col">Sand</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([id, m]) => (
            <tr key={id}>
              <th scope="row">{m.name}</th>
              <td>{m.currency(m.prices.graphite)}</td>
              <td>{feed.stock[id].graphite ? 'In stock' : <span className="oos">Sold out</span>}</td>
              <td>{feed.stock[id].sand ? 'In stock' : <span className="oos">Sold out</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
