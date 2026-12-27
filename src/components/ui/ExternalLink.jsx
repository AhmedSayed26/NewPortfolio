/** Link that opens in a new tab. */
export default function ExternalLink({ children, ...rest }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}
