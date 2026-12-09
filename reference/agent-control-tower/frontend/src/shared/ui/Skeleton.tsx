export interface SkeletonProps {
  /** What is loading, announced to assistive technology. */
  label: string;
  lines?: number;
}

/** Reserves space while data loads so the layout does not shift. */
export function Skeleton({ label, lines = 3 }: SkeletonProps) {
  return (
    <div className="ct-skeleton" role="status" aria-busy="true" aria-label={label}>
      {Array.from({ length: lines }, (_, index) => (
        <span key={index} className="ct-skeleton__line" />
      ))}
    </div>
  );
}
