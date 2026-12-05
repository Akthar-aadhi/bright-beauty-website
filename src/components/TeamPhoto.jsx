import Reveal from './Reveal';
import photo from '../assets/images/celebrity-work.jpg';
import './additions.css';

// No caption on purpose: add one only with verified names and details.
export default function TeamPhoto() {
  return (
    <section className="section" aria-label="Group photograph">
      <div className="container">
        <Reveal className="frame frame--photo">
          <div className="frame__clip">
            <img src={photo} alt="Framed group photograph of twelve people, three seated and nine standing" width="1284" height="723" loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
