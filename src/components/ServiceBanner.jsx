import { Link } from 'react-router-dom'

export default function ServiceBanner({ image, alt, eyebrow, title, text, to, cta }) {
  return (
    <Link
      to={to}
      className="group relative block h-[380px] overflow-hidden border border-[var(--line)] md:h-[460px]"
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-[#0B0709] via-[#0B0709]/55 to-[#0B0709]/10" />
      <span className="absolute inset-0 bg-gradient-to-l from-[#0B0709]/70 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-10">
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="title-naskh mt-3 text-2xl text-ivory md:text-[1.9rem]">{title}</h3>
        <p className="mt-3 max-w-sm text-[12.5px] leading-[2] text-ivory/60">{text}</p>
        <span className="btn btn-ghost mt-6 w-fit">{cta}</span>
      </div>
    </Link>
  )
}
