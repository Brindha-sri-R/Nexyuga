import { useEffect, useRef, useState } from 'react';
import ProductContactForm from '../../COMPONENTS/product_contact_form';

export default function ProductTwoPage() {
  const iframeRef = useRef(null);
  const [frameHeight, setFrameHeight] = useState(1200);

  const syncHeight = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;
      const next = Math.max(
        doc.documentElement?.scrollHeight || 0,
        doc.body?.scrollHeight || 0
      );
      if (next > 0) setFrameHeight(next);
    } catch {
      // ignore cross-origin access errors
    }
  };

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return undefined;
    window.addEventListener('resize', syncHeight);
    return () => window.removeEventListener('resize', syncHeight);
  }, []);

  return (
    <div style={{ width: '100%', paddingTop: 'clamp(72px, 8vw, 84px)', background: '#ffffff' }}>
      <iframe
        ref={iframeRef}
        src="/knotnex/index.html"
        title="KnotKnex"
        scrolling="no"
        onLoad={() => {
          syncHeight();
          window.setTimeout(syncHeight, 250);
        }}
        style={{
          width: '100%',
          height: `${frameHeight}px`,
          border: 'none',
          display: 'block',
          overflow: 'hidden',
        }}
      />
      <ProductContactForm defaultProduct="knotknex" />
    </div>
  );
}
