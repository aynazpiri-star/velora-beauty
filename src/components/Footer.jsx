import './footer.css'

const LINKS = [
  { href: '#products', label: 'فروشگاه' },
  { href: '#story', label: 'درباره ما' },
  { href: '#contact', label: 'تماس با ما' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-card">
          <nav className="footer-nav" aria-label="پیوندهای پانوشت">
            {LINKS.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#top" className="brand footer-brand" aria-label="لومیِل">
            lumiel
          </a>

          <p className="footer-copy">© ۲۰۲۴ لومیِل. تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  )
}
