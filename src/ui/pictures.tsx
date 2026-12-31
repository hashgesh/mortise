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

/** A plain background for pictures that are not a screen. */
export const Scene = ({ label, children }: { label: string; children: ReactNode }) => (
  <svg viewBox="0 0 360 210" role="img" aria-label={label}>
    <rect width="360" height="210" fill="#dfe7f5" />
    {children}
  </svg>
);

/** A labelled box. Broken ones are red. */
export const Box = ({ x, y, w, h = 34, text, fill, bad, size = 13 }: { x: number; y: number; w: number; h?: number; text: string; fill?: string; bad?: boolean; size?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx="6" fill={bad ? '#ffe3e3' : fill ?? '#fff'} stroke={bad ? red : ink} strokeWidth="2" />
    <text x={w / 2} y={h / 2 + size * 0.36} textAnchor="middle" fontSize={size} fontWeight="600" fill={bad ? red : ink}>{text}</text>
  </g>
);

export const Cat = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M-13-4l-1-13 9 6h10l9-6-1 13z" fill="#f08c00" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
    <ellipse rx="14" ry="12" fill="#f08c00" stroke={ink} strokeWidth="1.6" />
    <circle cx="-5" cy="-2" r="1.8" fill={ink} /><circle cx="5" cy="-2" r="1.8" fill={ink} />
    <path d="M-4 4q2 3 4 0q2 3 4 0" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
  </g>
);

/** The coloured line at the bottom of a screen that says how it ended. */
export const Banner = ({ ok, text }: { ok: boolean; text: string }) => (
  <g>
    <rect x="62" y="154" width="236" height="26" rx="5" fill={ok ? green : red} />
    <text x="74" y="171.5" fontSize="13" fontWeight="700" fill="#fff">{text}</text>
    <Mark x={284} y={167} ok={ok} />
  </g>
);

/** A row with a name on the left and a value on the right. Wrong ones are red. */
export const Row = ({ x = 62, y, w = 236, name, value, bad, good, bold }: { x?: number; y: number; w?: number; name: string; value: string; bad?: boolean; good?: boolean; bold?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height="26" rx="5" fill={bad ? '#ffe3e3' : good ? '#d8f3e3' : '#f1f4fa'} stroke={bad ? red : 'none'} strokeWidth="1.5" />
    <text x="10" y="17.5" fontSize="12.5" fontWeight={bold ? 700 : 400} fill={ink}>{name}</text>
    <text x={w - 10} y="17.5" textAnchor="end" fontSize="13" fontWeight="700" fill={bad ? red : good ? green : ink}>{value}</text>
  </g>
);
