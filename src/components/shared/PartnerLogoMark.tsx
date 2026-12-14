export function PartnerLogoMark({ id }: { id: string }) {
  switch (id) {
    case 'helvetia-grid':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 text-royal-600" aria-hidden="true">
          <path d="M5 25L12 8L17 18L22 10L27 25H5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'alderman-bank':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 text-royal-600" aria-hidden="true">
          <path d="M6 12L16 6L26 12H6Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 15V24M16 15V24M23 15V24M6 26H26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'kuroda-bio':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 text-royal-600" aria-hidden="true">
          <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 10V22M10 16H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'northsea-maritime':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 text-royal-600" aria-hidden="true">
          <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 16H25M16 6C19.5 10 19.5 22 16 26M16 6C12.5 10 12.5 22 16 26" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'cascadia-fiber':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 text-royal-600" aria-hidden="true">
          <rect x="6" y="6" width="8" height="8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="18" y="6" width="8" height="8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" />
          <rect x="6" y="18" width="8" height="8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" />
          <rect x="18" y="18" width="8" height="8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 text-royal-600" aria-hidden="true">
          <polygon points="16,4 27,10.5 27,21.5 16,28 5,21.5 5,10.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}
