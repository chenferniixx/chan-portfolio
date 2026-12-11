type MarqueeProps = {
  items: readonly string[];
  reverse?: boolean;
};

/** Infinite horizontal ticker. Decorative: the same content is exposed to screen readers elsewhere. */
export default function Marquee({ items, reverse = false }: MarqueeProps) {
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee" data-reverse={reverse} aria-hidden>
      {/* Two identical halves so the -50% translate loops seamlessly */}
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 gap-4 pr-4">
            {loop.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-8 py-4 text-2xl font-extrabold tracking-tight text-white/80 md:text-4xl"
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
