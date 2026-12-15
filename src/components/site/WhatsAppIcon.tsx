export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="none" stroke="currentColor">
      <path
        d="M10 2.5a7.5 7.5 0 0 0-6.4 11.4L2.6 17.4l3.6-1A7.5 7.5 0 1 0 10 2.5Z"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M7.4 6.9c-.3.9 0 2.2 1.3 3.5s2.600 1.700 3.500 1.300l.5-1-1.400-.8-.7.6c-.6-.200-1.500-1.100-1.700-1.700l.6-.7-.8-1.400-1.300.2Z"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
