import { useState } from 'react';
import ActionButton from './action_button';
import { StarburstDecor } from './icons';
import ScrollReveal from './scroll_reveal';
import './product_contact_form.css';

const PRODUCT_OPTIONS = [
  {
    id: 'vithara',
    label: 'Vithara',
    description:
      'Bring tactile Braille and audio learning to your classrooms or community.',
    placeholder: 'Tell us how we can help with Vithara...',
  },
  {
    id: 'knotknex',
    label: 'KnotKnex',
    description:
      'Explore adaptive, barrier-free workflows for your organization.',
    placeholder: 'Tell us how we can help with KnotKnex...',
  },
  {
    id: 'both',
    label: 'Both',
    description:
      'Partner with Nexyuga across both Vithara and KnotKnex.',
    placeholder: 'Tell us about your needs across Vithara and KnotKnex...',
  },
];

export default function ProductContactForm({ defaultProduct = 'vithara' }) {
  const [selectedProduct, setSelectedProduct] = useState(defaultProduct);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeMeta =
    PRODUCT_OPTIONS.find((item) => item.id === selectedProduct) ||
    PRODUCT_OPTIONS[0];

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="product-contact-section" id="product-contact">
      <div className="container">
        <ScrollReveal className="product-contact__shell" variant="up">
          {/* Calm Forest Nature Panel */}
          <aside className="product-contact__aside">
            <div className="product-contact__rings" aria-hidden="true" />

            <div className="product-contact__aside-top">
              <span className="product-contact__eyebrow">
                <StarburstDecor size={14} color="#9FE870" />
                <span>Get In Touch</span>
              </span>

              <h2 className="product-contact__title">
                Grow Inclusive Learning,{' '}
                <span className="product-contact__title-italic">Together.</span>
              </h2>

              <p className="product-contact__sub">{activeMeta.description}</p>

              <div
                className="product-contact__switcher"
                role="tablist"
                aria-label="Select product to enquire about"
              >
                {PRODUCT_OPTIONS.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedProduct === prod.id}
                    onClick={() => setSelectedProduct(prod.id)}
                    className={`product-contact__switch-btn ${
                      selectedProduct === prod.id
                        ? 'product-contact__switch-btn--active'
                        : ''
                    }`}
                  >
                    {prod.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Minimal Form Surface */}
          <div className="product-contact__form-wrap">
            {submitted ? (
              <div className="product-contact__success" role="status">
                <span className="product-contact__success-badge">
                  <StarburstDecor size={14} color="#173a25" />
                  <span>Message Sent</span>
                </span>
                <h3 className="product-contact__success-title">
                  Thank you, {formData.name.trim()}.
                </h3>
                <p className="product-contact__success-desc">
                  We received your enquiry for <strong>{activeMeta.label}</strong>{' '}
                  and will reply to <strong>{formData.email.trim()}</strong>{' '}
                  shortly.
                </p>
                <ActionButton
                  label="Send Another Message"
                  variant="green"
                  onClick={handleReset}
                />
              </div>
            ) : (
              <form className="product-contact__form" onSubmit={handleSubmit} noValidate>
                <div className="product-contact__row">
                  <div className="product-contact__field">
                    <label
                      className="product-contact__label"
                      htmlFor={`pc-name-${defaultProduct}`}
                    >
                      Name *
                    </label>
                    <input
                      id={`pc-name-${defaultProduct}`}
                      type="text"
                      className="product-contact__input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange('name')}
                      required
                    />
                  </div>

                  <div className="product-contact__field">
                    <label
                      className="product-contact__label"
                      htmlFor={`pc-email-${defaultProduct}`}
                    >
                      Email *
                    </label>
                    <input
                      id={`pc-email-${defaultProduct}`}
                      type="email"
                      className="product-contact__input"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange('email')}
                      required
                    />
                  </div>
                </div>

                <div className="product-contact__field">
                  <label
                    className="product-contact__label"
                    htmlFor={`pc-msg-${defaultProduct}`}
                  >
                    Message *
                  </label>
                  <textarea
                    id={`pc-msg-${defaultProduct}`}
                    className="product-contact__textarea"
                    placeholder={activeMeta.placeholder}
                    value={formData.message}
                    onChange={handleChange('message')}
                    required
                  />
                </div>

                {error && (
                  <p className="product-contact__error" role="alert">
                    {error}
                  </p>
                )}

                <div className="product-contact__footer">
                  <span className="product-contact__note">
                    We reply within 24 hours.
                  </span>
                  <ActionButton
                    type="submit"
                    label="Send Enquiry"
                    variant="green"
                  />
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
