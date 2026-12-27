/** Key / value rows (degree, school, certificates...), each under a rule that draws itself. */
export default function SpecList({ rows }) {
  return (
    <dl className="flex flex-col">
      {rows.map((row) => (
        <div
          key={row.value}
          data-about-item
          className="relative grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-0.5 py-2.5 text-sm"
        >
          <span
            data-about-rule
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left bg-line"
          />
          <dt className="section-label pt-0.5">{row.key}</dt>
          <dd className="font-medium">
            {row.value}
            {row.aside && <span className="text-muted-foreground"> · {row.aside}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
