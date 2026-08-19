type BrandMarkProps = { label?: string };

export function BrandMark({ label = 'AUREUM' }: BrandMarkProps) {
  return <div className="sb-brand" aria-label={label}><span className="sb-brand__gem" aria-hidden="true" /><span>{label}</span></div>;
}
