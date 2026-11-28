/**
 * The slanted band behind the opening: the outline of the large hexagon that lies in the
 * background of every app page (same path, same stroke width as in the app's markup),
 * placed so that one corner is in view. Colours: the app's gradient for this outline
 * at its opacity of 0.4, computed over the ground (tokens --band-a and --band-b).
 */
export function Band() {
  return (
    <svg className="band" viewBox="0 0 698 696" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vy-band" x1="212.5" y1="-39.5" x2="473.5" y2="713.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#076f5a" />
          <stop offset="1" stopColor="#1c1a5b" />
        </linearGradient>
      </defs>
      <path
        d="M337.741 19.7894L680 171.088V537.526L337.724 676.48L18 537.831V170.771L337.741 19.7894Z"
        stroke="url(#vy-band)"
        strokeWidth="28"
      />
    </svg>
  )
}
