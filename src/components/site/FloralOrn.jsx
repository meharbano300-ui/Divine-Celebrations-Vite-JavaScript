export function FloralOrn({
  side = "left",
  dark = false
}) {
  return <span className={`floral-orn ${side} ${dark ? "on-dark" : ""}`} aria-hidden="true">
      <span className="fo-line" />
      <svg viewBox="0 0 24 24" className="fo-flower" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="1.9" ry="3.4" fill="currentColor" fillOpacity="0.15" />
          <ellipse cx="12" cy="18.5" rx="1.9" ry="3.4" fill="currentColor" fillOpacity="0.15" />
          <ellipse cx="5.5" cy="12" rx="3.4" ry="1.9" fill="currentColor" fillOpacity="0.15" />
          <ellipse cx="18.5" cy="12" rx="3.4" ry="1.9" fill="currentColor" fillOpacity="0.15" />
          <ellipse cx="7.2" cy="7.2" rx="1.4" ry="2.4" transform="rotate(-45 7.2 7.2)" fill="currentColor" fillOpacity="0.1" />
          <ellipse cx="16.8" cy="7.2" rx="1.4" ry="2.4" transform="rotate(45 16.8 7.2)" fill="currentColor" fillOpacity="0.1" />
          <ellipse cx="7.2" cy="16.8" rx="1.4" ry="2.4" transform="rotate(45 7.2 16.8)" fill="currentColor" fillOpacity="0.1" />
          <ellipse cx="16.8" cy="16.8" rx="1.4" ry="2.4" transform="rotate(-45 16.8 16.8)" fill="currentColor" fillOpacity="0.1" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </g>
      </svg>
    </span>;
}