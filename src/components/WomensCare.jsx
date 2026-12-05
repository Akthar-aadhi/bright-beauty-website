import Reveal from './Reveal';
import './additions.css';

export default function WomensCare() {
  return (
    <section className="section section--low">
      <div className="container">
        <Reveal className="womens">
          <svg className="womens__art" viewBox="0 0 120 80" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M60 12C48 26 48 48 60 64C72 48 72 26 60 12Z" />
            <path d="M60 64C42 64 28 52 26 32C44 34 56 46 60 64ZM60 64C78 64 92 52 94 32C76 34 64 46 60 64Z" />
            <path d="M60 68C40 76 22 70 10 56C28 52 46 56 60 68ZM60 68C80 76 98 70 110 56C92 52 74 56 60 68Z" />
          </svg>
          <h2 className="womens__title">
            <span>Bright &amp; Beauty</span> <span className="womens__main">Women&rsquo;s Care</span> <span className="womens__soon">Coming Soon</span>
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
