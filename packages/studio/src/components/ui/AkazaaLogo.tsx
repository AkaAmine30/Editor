export function AkazaaLogo() {
  // AkaZaa Editor brand mark: a rounded play badge plus the wordmark in the text colour.
  return (
    <span className="flex items-center gap-2 select-none" aria-label="AkaZaa Editor">
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="akz-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4D8D" />
            <stop offset="1" stopColor="#7B5CFF" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill="url(#akz-g)" />
        <path d="M12 9.5v13l11-6.5-11-6.5Z" fill="#fff" />
      </svg>
      <span className="text-step-12 font-semibold tracking-tight text-text-0">
        AkaZaa <span className="font-normal text-text-2">Editor</span>
      </span>
    </span>
  );
}
