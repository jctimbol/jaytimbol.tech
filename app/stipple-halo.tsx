/**
 * SVG filter that draws a stippled, background-coloured halo behind text.
 *
 * How it works:
 *  1. Thicken the text's silhouette (dilate) and blur it, giving a soft
 *     mask that is solid near the letters and fades out with distance.
 *  2. Threshold that mask against fine noise, so the fade becomes a field
 *     of dots that grows sparser toward the edge, like engraving stipple.
 *  3. Fill the dots with the paper colour and lay the text back on top.
 *
 * Two copies that differ only in how far the halo may spread past the
 * element they are applied to (the filter region, in % of its box):
 *  - #stipple-halo: for a whole page; 5% of a page is plenty of room.
 *  - #stipple-halo-text: for a single heading or line, whose box is short,
 *    so it needs a much larger share of its height above and below.
 * Applied in globals.css with `filter: url(#...)`.
 */

// Steps 1–3 above; shared by both filters.
function Primitives() {
  return (
    <>
      {/* 1. Soft, spreading silhouette of the text. */}
      <feMorphology
        in="SourceAlpha"
        operator="dilate"
        radius="6"
        result="spread"
      />
      <feGaussianBlur in="spread" stdDeviation="11" result="blurred" />
      {/* Blurring thin strokes leaves a faint mask; boost it so it is
          solid near the letters before it fades. */}
      <feComponentTransfer in="blurred" result="soft">
        <feFuncA type="linear" slope="2.6" />
      </feComponentTransfer>

      {/* 2. Fine grain, stretched to use the full 0–1 range in alpha. */}
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.9"
        numOctaves="2"
        seed="7"
        result="noise"
      />
      <feColorMatrix
        in="noise"
        type="matrix"
        values="0 0 0 0 0
                0 0 0 0 0
                0 0 0 0 0
                3.2 0 0 0 -1.1"
        result="grain"
      />

      {/* Dot appears where 1.7·soft + grain clears the threshold. */}
      <feComposite
        in="soft"
        in2="grain"
        operator="arithmetic"
        k1="0"
        k2="1.7"
        k3="1"
        k4="-1.2"
        result="mix"
      />
      <feComponentTransfer in="mix" result="stipple">
        <feFuncA type="discrete" tableValues="0 1" />
      </feComponentTransfer>

      {/* 3. Paper-coloured dots, text on top. */}
      <feFlood floodColor="#fff" result="paper" />
      <feComposite in="paper" in2="stipple" operator="in" result="halo" />
      <feMerge>
        <feMergeNode in="halo" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </>
  );
}

export default function StippleHalo() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute" }}
    >
      <defs>
        <filter
          id="stipple-halo"
          x="-5%"
          y="-5%"
          width="110%"
          height="110%"
          colorInterpolationFilters="sRGB"
        >
          <Primitives />
        </filter>
        <filter
          id="stipple-halo-text"
          x="-5%"
          y="-60%"
          width="110%"
          height="220%"
          colorInterpolationFilters="sRGB"
        >
          <Primitives />
        </filter>
      </defs>
    </svg>
  );
}
