/** Link that opens in a new tab, and says so to screen readers. */
export default function ExternalLink({ children, ...rest }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
