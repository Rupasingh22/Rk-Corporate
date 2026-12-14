interface CorporateLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

export function CorporateLogo({ variant = 'dark', showTagline = false }: CorporateLogoProps) {
  const isLightText = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-md shadow-editorial ${
          isLightText
            ? 'border border-white/20 bg-white/10'
            : 'border border-midnight-900/10 bg-midnight-gradient'
        }`}
      >
        <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6" aria-hidden="true">
          <path d="M8 11H14.5L20 26L25.5 11H32L22.5 31H17.5L8 11Z" fill="#FFFFFF" />
          <path d="M14.5 11H25.5L22.6 16.5H17.4L14.5 11Z" fill="#78A6FA" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span
          className={`font-display text-lg font-extrabold tracking-tight leading-none ${
            isLightText ? 'text-white' : 'text-midnight-900'
          }`}
        >
          RK<span className={isLightText ? 'text-royal-300' : 'text-royal-600'}>Corporate</span>
        </span>
        {showTagline ? (
          <span
            className={`mt-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.22em] ${
              isLightText ? 'text-silver-300' : 'text-silver-500'
            }`}
          >
            Global Advisory
          </span>
        ) : null}
      </div>
    </div>
  );
}
