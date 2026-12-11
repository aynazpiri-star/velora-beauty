import Brand from './Brand';
import { contact } from '../data/content';
import { ArrowLeft, Clock, Instagram, Phone, Pin } from './icons';

export default function Footer({ onBook }) {
  return (
    <footer className="footer" id="contact">
      <div className="footer__main">
        <div className="footer__brand">
          <Brand tone="dark" />
          <p>کلینیک دندانپزشکی یو.مد — مراقبت، زیبایی و تکنولوژی برای لبخندی ماندگار.</p>
        </div>

        <ul className="footer__links">
          <li>
            <a href={contact.phoneHref}>
              <span className="footer__ic">
                <Phone size={15} />
              </span>
              {contact.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={contact.addressHref} target="_blank" rel="noreferrer">
              <span className="footer__ic">
                <Pin size={15} />
              </span>
              {contact.addressDisplay}
            </a>
          </li>
          <li>
            <span className="footer__static">
              <span className="footer__ic">
                <Clock size={15} />
              </span>
              {contact.hoursDisplay}
            </span>
          </li>
          <li>
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              <span className="footer__ic">
                <Instagram size={15} />
              </span>
              <span dir="ltr">{contact.instagramDisplay}</span>
            </a>
          </li>
        </ul>

        <div className="footer__cta">
          <p>برای مشاوره و رزرو نوبت، همین حالا وقت خود را انتخاب کنید.</p>
          <button type="button" className="btn btn--sand" onClick={onBook}>
            رزرو وقت ملاقات
            <span className="btn__circle">
              <ArrowLeft size={14} />
            </span>
          </button>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© ۱۴۰۵ کلینیک دندانپزشکی یو.مد. تمامی حقوق محفوظ است.</span>
        <span>تهران، ایران</span>
      </div>
    </footer>
  );
}
