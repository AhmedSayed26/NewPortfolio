/** A number whose digits spin down to their value (see AboutMotion). Non-digits ("+", ".") stay put. */
export default function Odometer({ value }) {
  return (
    <span
      role="img"
      aria-label={value}
      className="flex text-[clamp(2.75rem,min(5vw,8svh),4.75rem)] font-black leading-none tracking-[-0.03em] tabular-nums [font-stretch:80%]"
    >
      {[...value].map((ch, i) =>
        /\d/.test(ch) ? (
          <Digit key={i} digit={Number(ch)} />
        ) : (
          <span key={i} aria-hidden="true" className="px-[0.05em] text-brand-text">
            {ch}
          </span>
        )
      )}
    </span>
  );
}

// A column of 20 digits (0-9 twice), 5% each, resting on the second run.
function Digit({ digit }) {
  const target = 10 + digit;
  return (
    <span aria-hidden="true" className="relative h-[1em] overflow-clip">
      <span
        data-odo-col
        data-target={target}
        className="flex flex-col"
        style={{ transform: `translateY(-${target * 5}%)` }}
      >
        {Array.from({ length: 20 }, (_, d) => (
          <span key={d} className="h-[1em]">
            {d % 10}
          </span>
        ))}
      </span>
    </span>
  );
}
