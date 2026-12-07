import ActionButton from '../../COMPONENTS/action_button';
import PillBadge from '../../COMPONENTS/pill_badge';
import './products_page.css';

export default function ProductTwoPage({ onNavigate }) {
  return (
    <div className="reveal">
      <section className="vithara-hero">
        <div className="container">
          <div className="vithara-hero__content">
            <PillBadge label="NEXYUGA PRODUCT · PRODUCT 2" />
            <h1 className="vithara-hero__title">
              NEX-Touch &amp; Tactile Innovations.
              <span className="vithara-hero__italic">
                Built for Every Classroom.
              </span>
            </h1>
            <p className="vithara-hero__desc">
              This is the second product page slot—ready for your Figma design
              and product details.
            </p>
            <div className="vithara-hero__actions">
              <ActionButton
                label="Back to Vithara"
                variant="green"
                onClick={() => onNavigate('products')}
              />
              <a href="#footer-cta" className="btn-outline-pill">
                Partner With Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
