/**
 * The launch indicator. The release is delayed pending further review, so the
 * readout states the status instead of counting down to the original date.
 * `mega` sets it as a monumental readout at the foot of a closing section.
 */
export function Countdown({ className = "", mega = false }: { className?: string; mega?: boolean }) {
  return (
    <div className={`countdown${mega ? " countdown-mega" : ""} ${className}`}>
      <p className="countdown-label">
        <i aria-hidden="true" />
        Release / Delayed
      </p>
      <p className="countdown-live">{mega ? "Delayed." : "New date to be announced."}</p>
    </div>
  );
}
