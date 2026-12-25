/** Endless sideways strip. The second copy fills the gap as the first leaves, and is hidden from screen readers. */
export function Ticker({ children, className = "", slow = false }: { children: React.ReactNode; className?: string; slow?: boolean }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`ticker flex w-max ${slow ? "ticker-slow" : ""}`}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
