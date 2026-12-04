import ActionButton from '../../COMPONENTS/action_button';
import PillBadge from '../../COMPONENTS/pill_badge';
import './products_page.css';

const PRODUCT_ITEMS = [
  {
    title: 'Vithara System',
    description:
      'Tactile Braille and audio-supported learning experience designed for visually impaired children.',
  },
  {
    title: 'NEX-Touch Tablet',
    description:
      'Accessible tactile-audio tablet built for independent classroom and home exploration.',
  },
  {
    title: 'NEX-Slate Digital',
    description:
      'Digital Braille writing and reading companion for foundational literacy.',
  },
];

export default function ProductsPage({ onNavigate }) {
  return (
    <div className="reveal">
      <section className="products-section">
        <div className="container">
          <div className="products-header">
            <PillBadge label="Our Products" />
            <h1 className="products-header__title">
              Accessible Tools Designed for Independent Learning.
            </h1>
            <p className="products-header__desc">
              Explore Nexyuga&apos;s assistive hardware and software ecosystem
              built for inclusive education.
            </p>
            <ActionButton
              label="See Vyuga Events"
              variant="green"
              onClick={() => onNavigate('events')}
            />
          </div>

          <div className="products-grid">
            {PRODUCT_ITEMS.map((item) => (
              <article className="product-card" key={item.title}>
                <h2 className="product-card__title">{item.title}</h2>
                <p className="product-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
