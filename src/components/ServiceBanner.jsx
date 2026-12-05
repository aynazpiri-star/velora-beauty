import { Link } from 'react-router-dom'

export default function ServiceBanner({ image, alt, eyebrow, title, text, to, cta }) {
  return (
    <Link
      to={to}
      className="group relative flex h-[280px] items-end overflow-hidden border border-[var(--line)] md:h-[320px]"
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-l from-[#080506] via-[#080506]/70 to-[#080506]/15" />
      <span className="absolute inset-0 bg-gradient-to-t from-[#080506]/85 via-transparent to-transparent" />
      <div className="relative w-full max-w-xl p-7 md:p-11">
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="display-nastaliq mt-2 text-[1.45rem] leading-[1.9] text-ivory md:text-[1.85rem]">
          {title}
        </h3>
        <p className="mt-2 max-w-sm text-[12px] leading-[2] text-ivory/60">{text}</p>
        <span className="link-underline mt-5">{cta}</span>
      </div>
    </Link>
  )
}
