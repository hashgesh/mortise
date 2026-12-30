import type { ReactNode } from 'react';

export const ink = '#1d1e24', red = '#c92a2a', green = '#0b6b4a', gray = '#8d93a1';

/** A device whose screen spans x 50 to 310 and y 22 to 188. */
export const Screen = ({ label, fill = '#fff', children }: { label: string; fill?: string; children: ReactNode }) => (
  <svg viewBox="0 0 360 210" role="img" aria-label={label}>
    <rect width="360" height="210" fill="#dfe7f5" />
    <rect x="40" y="12" width="280" height="186" rx="14" fill={ink} />
    <rect x="50" y="22" width="260" height="166" rx="6" fill={fill} />
    {children}
  </svg>
);

export const Mark = ({ x, y, ok, r = 11 }: { x: number; y: number; ok: boolean; r?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 11})`}>
    <circle r="11" fill={ok ? green : red} />
    <path d={ok ? 'M-5 0l4 4 7-8' : 'M-4-4l8 8M4-4l-8 8'} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
