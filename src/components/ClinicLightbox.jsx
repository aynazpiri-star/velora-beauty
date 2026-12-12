import { useEffect } from 'react'
import { Close } from './Icons'

export default function ClinicLightbox({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#04101a]/85 backdrop-blur-md"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-[980px] overflow-hidden rounded-[24px] border border-white/15">
        <img
          src="/images/clinic-reception.webp"
          alt="فضای پذیرش کلینیک YU.MED"
          className="max-h-[76vh] w-full object-cover"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:bg-black/50"
        >
          <Close className="h-4 w-4" />
        </button>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08131d] via-[#08131d]/80 to-transparent p-5">
          <p className="text-[13px] font-semibold text-white">کلینیک YU.MED</p>
          <p className="mt-1 text-[11px] text-white/60">
            فضای پذیرش و انتظار — نور طبیعی، متریال آرام و طراحی مینیمال.
          </p>
        </div>
      </div>
    </div>
  )
}
