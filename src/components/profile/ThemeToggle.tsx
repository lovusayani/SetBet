import { MoonStar, SunMedium } from 'lucide-react';
import type { ThemeMode } from '../../utils/theme';
import { SegmentedControl } from '../ui/SegmentedControl';
export function ThemeToggle({ value, onChange }: { value: ThemeMode; onChange: (value: ThemeMode) => void }) { return <div className="sb-theme-toggle"><div><SunMedium size={18} /><span>Appearance</span></div><SegmentedControl value={value} onChange={(next) => onChange(next as ThemeMode)} segments={[{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }]} /><MoonStar className="sb-theme-toggle__moon" size={18} /></div>; }
