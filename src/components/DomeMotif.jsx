export default function DomeMotif({ className }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none">
      <path
        d="M100 10 C 140 10 160 55 160 90 L160 170 L40 170 L40 90 C40 55 60 10 100 10 Z"
        fill="currentColor"
      />
      <rect x="90" y="0" width="20" height="18" fill="currentColor" />
    </svg>
  );
}
