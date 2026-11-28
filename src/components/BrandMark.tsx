export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="116" height="116" rx="27" fill="#000" />
        <rect
          x="2.5"
          y="2.5"
          width="115"
          height="115"
          rx="26.5"
          stroke="#fff"
          strokeOpacity=".16"
          fill="none"
        />
        <text
          x="60"
          y="83"
          textAnchor="middle"
          fontFamily="Inter, system-ui, sans-serif"
          fontWeight="900"
          fontSize="74"
          letterSpacing="-3"
          fill="#fff"
        >
          F
        </text>
      </svg>
      <span className="font-logo text-[20px] font-black tracking-[-0.04em] text-white">
        First <span className="text-zinc-400">Meta</span>
      </span>
    </span>
  );
}
