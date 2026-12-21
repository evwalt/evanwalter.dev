/** A link that opens a new tab and says so to screen readers. */
export function ExternalLink({ children, ...props }: React.ComponentProps<'a'>) {
  return (
    <a target="_blank" rel="noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
