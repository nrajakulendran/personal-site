// Small line-drawn nautilus, the site's home button. Inherits the text colour.
export default function ShellIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.58 9.96 L13.65 9.09 L13.53 8.20 L13.23 7.32 L12.75 6.48 L12.08 5.74 L11.25 5.12 L10.29 4.66 L9.21 4.39 L8.06 4.34 L6.89 4.53 L5.73 4.96 L4.65 5.63 L3.69 6.54 L2.90 7.65 L2.33 8.95 L2.02 10.38 L2.00 11.90 L2.29 13.45 L2.90 14.96 L3.84 16.37 L5.07 17.60 L6.58 18.60 L8.32 19.30 L10.23 19.66 L12.24 19.63 L14.27 19.19 L16.24 18.32 L18.06 17.03 L19.65 15.35 L20.91 13.31 L21.77 10.99 L22.00 9.96 L13.58 9.96" />
      <path d="M12.57 9.96 L11.78 8.79 L10.76 8.21 L9.78 8.14 L9.02 8.44 L8.56 8.94 L8.39 9.49 L8.47 9.96 L8.69 10.29 L8.98 10.45 L9.26 10.47 L9.48 10.38 L9.61 10.24 L9.65 10.08 L9.63 9.95 L9.57 9.86 L9.48 9.81 L9.40 9.81 L9.34 9.83 L9.31 9.87 L9.29 9.92 L9.30 9.96" strokeWidth={1} />
    </svg>
  );
}
