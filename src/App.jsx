import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import { EnquiryContext } from './enquiry';
import { enquirySubmit } from './forms';

export default function App() {
  const [product, setProduct] = useState(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <EnquiryContext.Provider value={(name = '') => setProduct(name)}>
      <div className="ps-page ps-layout">
        <Header />
        <div className="ps-home ps-home--5 lft_nav">
          <Hero />
          <MainContent />
        </div>
        <Footer />
      </div>

      {showTop && (
        <button className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
      )}

      {product !== null && (
        <div className="enq-backdrop" onClick={() => setProduct(null)}>
          <form className="enq-box" onClick={(e) => e.stopPropagation()} onSubmit={enquirySubmit}>
            <h3>Get Quote{product && `: ${product}`}</h3>
            <input className="form-control" name="mobile" placeholder="Mobile number" required />
            <textarea className="form-control" placeholder="Your requirement" />
            <button className="ps-btn ps-btn--warning" type="submit">Send</button>
            <button type="button" onClick={() => setProduct(null)}>Close</button>
          </form>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
