export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line-soft)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_50%_-10%,rgba(58,21,33,0.55),transparent_65%)]" />
      <div className="shell relative page-top pb-10 md:pb-14">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="title-naskh mt-3 text-[1.9rem] leading-[1.5] md:text-[2.6rem]">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-[13px] leading-[2.1] text-ivory/55">{description}</p>}
        {children}
      </div>
    </section>
  )
}
