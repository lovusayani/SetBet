type Segment = { value: string; label: string };
type SegmentedControlProps = { segments: Segment[]; value: string; onChange: (value: string) => void };

export function SegmentedControl({ segments, value, onChange }: SegmentedControlProps) {
  return <div className="sb-segmented" role="tablist">{segments.map((segment) => <button key={segment.value} type="button" role="tab" aria-selected={value === segment.value} className={value === segment.value ? 'is-active' : ''} onClick={() => onChange(segment.value)}>{segment.label}</button>)}</div>;
}
