export default function Brand({ tone = 'light', size = 'md' }) {
  return (
    <a
      className={`brand brand--${tone} brand--${size}`}
      href="#home"
      aria-label="YU.MED Dental Care"
    >
      <span className="brand__mark">YU.MED</span>
      <span className="brand__sub">DENTAL CARE</span>
    </a>
  );
}
