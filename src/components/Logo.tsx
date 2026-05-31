// An approximation of the Wikipedia puzzle-globe wordmark used in the header.
export function Logo() {
  return (
    <a href="/" class="wp-logo" aria-label="Wikipedia, the free encyclopedia">
      <span class="wp-logo-globe" aria-hidden="true">
        <svg viewBox="0 0 100 100" width="50" height="50">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#000" stroke-width="2" />
          <g fill="none" stroke="#000" stroke-width="1.4">
            <ellipse cx="50" cy="50" rx="46" ry="20" />
            <ellipse cx="50" cy="50" rx="46" ry="38" />
            <ellipse cx="50" cy="50" rx="20" ry="46" />
            <ellipse cx="50" cy="50" rx="38" ry="46" />
            <line x1="4" y1="50" x2="96" y2="50" />
            <line x1="50" y1="4" x2="50" y2="96" />
          </g>
          <g fill="#000" font-family="serif" font-size="13" text-anchor="middle">
            <text x="50" y="32">S</text>
            <text x="33" y="58">ウ</text>
            <text x="68" y="58">Я</text>
            <text x="50" y="78">अ</text>
          </g>
        </svg>
      </span>
      <span class="wp-logo-text">
        <span class="wp-wordmark">SIKIPEDIA</span>
        <span class="wp-tagline">The Free Encyclopedia</span>
      </span>
    </a>
  )
}
