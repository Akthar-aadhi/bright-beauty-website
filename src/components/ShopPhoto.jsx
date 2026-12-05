import Reveal from './Reveal';
import shop from '../assets/images/bright-beauty-shop.jpg';
import './additions.css';

export default function ShopPhoto() {
  return (
    <section className="section section--low" aria-label="Our salon">
      <div className="container">
        <Reveal className="frame frame--shop">
          <div className="frame__clip">
            <img src={shop} alt="Inside Bright & Beauty Salon & Spa: signage wall, waiting bench and styling chairs" width="1536" height="1024" loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
