import { EXPORT_CONTACT } from '../data/leatherCatalogue';

interface FloatingWhatsAppButtonProps {
  offsetForStickyBar?: boolean;
}

const PREFILLED_MESSAGE =
  'Hello Radhe Leather, I want to enquire about bulk leather export order.';

export function FloatingWhatsAppButton({
  offsetForStickyBar = false,
}: FloatingWhatsAppButtonProps) {
  const whatsappUrl = `https://wa.me/${EXPORT_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    PREFILLED_MESSAGE
  )}`;

  return (
    <div
      className={`no-print fixed right-4 sm:right-7 z-40 group transition-all duration-state-change ${
        offsetForStickyBar ? 'bottom-[116px] sm:bottom-[84px]' : 'bottom-[20px]'
      }`}
    >
      {/* Hover / Focus Tooltip */}
      <div
        role="tooltip"
        className="hidden sm:flex items-center gap-2 absolute right-full mr-3.5 top-1/2 -translate-y-1/2 bg-espresso text-on-espresso border border-gold/40 px-3.5 py-2 rounded-sm shadow-lg whitespace-nowrap font-body text-body-sm opacity-0 translate-x-1 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-state-change"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] shrink-0" aria-hidden="true" />
        <span>Chat on WhatsApp - We reply in 10 mins</span>
      </div>

      {/* Subtle Pulse Halo */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping motion-reduce:animate-none pointer-events-none"
      />

      {/* Circular Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp - We reply in 10 mins"
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_8px_24px_rgba(22,19,16,0.28)] ring-2 ring-gold/50 transition-transform duration-state-change hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        {/* Top-Right Online Indicator Dot */}
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#22C55E] ring-2 ring-espresso"
        />

        {/* Official WhatsApp Glyph */}
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
        >
          <path d="M16.004 2.667C8.64 2.667 2.671 8.636 2.671 16c0 2.349.615 4.643 1.781 6.663L2.56 29.333l6.833-1.792a13.28 13.28 0 0 0 6.611 1.763h.006c7.363 0 13.332-5.969 13.332-13.332 0-3.562-1.387-6.91-3.905-9.429a13.245 13.245 0 0 0-9.433-3.876Zm7.813 18.918c-.329.927-1.915 1.774-2.663 1.886-.683.102-1.547.145-2.497-.157-.576-.183-1.315-.427-2.263-.837-3.981-1.719-6.581-5.73-6.78-5.995-.199-.265-1.619-2.155-1.619-4.11 0-1.956 1.025-2.918 1.389-3.315.364-.397.794-.497 1.059-.497.265 0 .53.003.761.014.244.012.572-.093.894.682.329.794 1.125 2.749 1.224 2.948.099.198.165.43.033.695-.133.265-.199.43-.397.662-.199.232-.418.518-.596.695-.199.198-.406.413-.174.81.232.397 1.031 1.701 2.214 2.756 1.522 1.356 2.805 1.776 3.202 1.975.397.198.629.165.86-.099.232-.265.993-1.158 1.258-1.555.265-.397.53-.331.894-.199.364.132 2.317 1.092 2.714 1.291.397.199.662.298.761.464.1.165.1.959-.23 1.886Z" />
        </svg>
      </a>
    </div>
  );
}
