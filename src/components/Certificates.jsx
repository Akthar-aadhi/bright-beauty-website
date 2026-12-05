import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import covid from '../assets/images/certificate-covid.jpg';
import './additions.css';

// Add further certificates here once the genuine scans are in src/assets/images/.
const CERTIFICATES = [{ title: 'COVID-19 Health, Safety & Hygiene Certificate', src: covid }];

export default function Certificates() {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (!open) return;
    dialog.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <section className="section" id="certificates">
      <div className="container">
        <div className="section-heading section-heading--center">
          <h2 className="h2">Certificates</h2>
        </div>
        <ul className="certs">
          {CERTIFICATES.map((c) => (
            <li key={c.title}>
              <Reveal>
                <button type="button" className="cert" onClick={() => setOpen(c)}>
                  <span className="cert__image"><img src={c.src} alt={c.title} loading="lazy" /></span>
                  <span className="cert__title">{c.title}</span>
                  <span className="cert__hint">Tap to enlarge</span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {open && (
        <dialog ref={dialog} className="cert-dialog" aria-label={open.title} onClose={() => setOpen(null)} onClick={() => dialog.current.close()}>
          <button type="button" className="cert-dialog__close" aria-label="Close">&times;</button>
          <img src={open.src} alt={open.title} />
        </dialog>
      )}
    </section>
  );
}
