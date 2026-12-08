// Simple outline icons for "Why choose us". Stroke uses currentColor.
const base = { width: 52, height: 52, viewBox: '0 0 48 48', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

const icons = {
  menu: (
    <svg {...base}>
      <path d="M8 32h32" />
      <path d="M11 32a13 13 0 0 1 26 0" />
      <path d="M24 19v-2" />
      <circle cx="24" cy="15.5" r="1.5" />
      <path d="M6 36h36" />
    </svg>
  ),
  ambience: (
    <svg {...base}>
      <path d="M24 4v10" />
      <path d="M14 26a10 10 0 0 1 20 0z" />
      <path d="M21 30a3 3 0 0 0 6 0" />
      <path d="M12 36l-3 3M36 36l3 3M24 37v5" />
    </svg>
  ),
  slow: (
    <svg {...base}>
      <path d="M10 22h28v10a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z" />
      <path d="M7 22h34" />
      <path d="M18 16c-2-2 2-4 0-6M24 16c-2-2 2-4 0-6M30 16c-2-2 2-4 0-6" />
      <path d="M17 44c2-2 2-4 0-5M24 44c2-2 2-4 0-5M31 44c2-2 2-4 0-5" />
    </svg>
  ),
  pin: (
    <svg {...base}>
      <path d="M24 42s-12-11-12-21a12 12 0 0 1 24 0c0 10-12 21-12 21z" />
      <circle cx="24" cy="21" r="4.5" />
    </svg>
  ),
}

export default function Icon({ name }) {
  return icons[name] || null
}
