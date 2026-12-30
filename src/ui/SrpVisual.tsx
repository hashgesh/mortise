import { useState } from 'react';
import { useMessages } from '../store';

type Part = 'radio' | 'lamp' | 'clock';
const parts: Part[] = ['radio', 'lamp', 'clock'];
const code = { lamp: 'class Lamp { light() }', radio: 'class Radio { play() }', clock: 'class Clock { time() }' };
const gray = '#8d93a1';

/** One device that does three jobs, next to three devices. Changing a part switches off whatever it is built into. */
export function SrpVisual() {
  const t = useMessages().devices;
  const [changing, setChanging] = useState<Part | undefined>('radio');
  const works = (part: Part) => part !== changing;
  const result = (all: boolean) => (!changing ? t.allWork : all ? t.allOff : t.oneOff[changing]);
  return (
    <section className="visual" aria-label={t.title}>
      <p className="lead">{t.lead[changing ?? 'none']}</p>
      <div className="row">
        {parts.map((part) => (
          <button key={part} aria-pressed={changing === part} onClick={() => setChanging(changing === part ? undefined : part)}>{t.change[part]}</button>
        ))}
      </div>
      <div className="pair" aria-live="polite">
        <figure>
          <figcaption>{t.together}</figcaption>
          <Room lit={!changing} label={`${t.together}. ${result(true)}`}><AllInOne on={!changing} changing={changing} /></Room>
          <p className={changing ? 'worse' : undefined}>{result(true)}</p>
          <pre className={changing && 'touched'}>{'class LampRadioClock {\n\tlight()\n\tplay()\n\ttime()\n}'}</pre>
        </figure>
        <figure>
          <figcaption>{t.apart}</figcaption>
          <Room lit={works('lamp')} label={`${t.apart}. ${result(false)}`}>
            <g transform="translate(75 160)"><Radio on={works('radio')} /></g>
            <g transform="translate(185 160)"><Lamp on={works('lamp')} /></g>
            <g transform="translate(290 160)"><Clock on={works('clock')} /></g>
            {changing && <Screwdriver x={{ radio: 75, lamp: 185, clock: 290 }[changing]} y={changing === 'lamp' ? 84 : 132} flat={changing === 'lamp'} />}
          </Room>
          <p className={changing ? 'better' : undefined}>{result(false)}</p>
          <pre>{(['lamp', 'radio', 'clock'] as const).map((part) => <span key={part} className={works(part) ? undefined : 'touched'}>{code[part]}{'\n'}</span>)}</pre>
        </figure>
      </div>
      <p className="rule">{t.rule}</p>
    </section>
  );
}

function Room({ lit, label, children }: { lit: boolean; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label={label} color={lit ? '#1d1e24' : '#fff'}>
      <rect width="360" height="200" fill={lit ? '#ffeeb8' : '#343a56'} />
      <rect y="160" width="360" height="40" fill={lit ? '#b9784a' : '#4b3a3a'} />
      {children}
    </svg>
  );
}

// Every device stands on y = 0, centered on x = 0.
function Shade({ on }: { on: boolean }) {
  return (
    <>
      {on && <path d="M-28-58h56l44 58h-144z" fill="#fff3a6" />}
      <path d="M-3-60h6v56h-6z" fill="#1d1e24" />
      <path d="M-30-56l12-34h36l12 34z" fill={on ? '#ffd43b' : gray} stroke="#1d1e24" strokeWidth="2" />
    </>
  );
}
const Lamp = ({ on }: { on: boolean }) => <><Shade on={on} /><rect x="-20" y="-7" width="40" height="7" rx="3" fill="#1d1e24" /></>;

function Radio({ on }: { on: boolean }) {
  return (
    <>
      <path d="M22-50l16-34" stroke="#1d1e24" strokeWidth="3" />
      <rect x="-40" y="-52" width="80" height="52" rx="6" fill={on ? '#e8590c' : gray} stroke="#1d1e24" strokeWidth="2" />
      <Speaker x={-16} on={on} />
      <path d="M12-36h18M12-26h18" stroke="#1d1e24" strokeWidth="3" />
    </>
  );
}
function Speaker({ x, on }: { x: number; on: boolean }) {
  return (
    <>
      <circle cx={x} cy="-26" r="17" fill="#fff" stroke="#1d1e24" strokeWidth="2" />
      <circle cx={x} cy="-26" r="8" fill={on ? '#1d1e24' : gray} />
      {on && <path d={`M${x - 28}-84v-20l15-4v20M${x + 4}-68v-16l12-3v16`} fill="none" stroke="currentColor" strokeWidth="3" />}
      {on && [[-32, -83], [-17, -87], [0, -67], [12, -70]].map(([dx, y]) => <ellipse key={dx} cx={x + dx} cy={y} rx="5" ry="4" fill="currentColor" />)}
    </>
  );
}

function Clock({ on }: { on: boolean }) {
  return (
    <>
      <path d="M-16-8l-8 8M16-8l8 8" stroke="#1d1e24" strokeWidth="5" />
      <circle cy="-30" r="28" fill={on ? '#2440d8' : gray} stroke="#1d1e24" strokeWidth="2" />
      <Dial x={0} y={-30} on={on} />
    </>
  );
}
function Dial({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <>
      <circle cx={x} cy={y} r="20" fill={on ? '#fff' : '#c3c7d1'} stroke="#1d1e24" strokeWidth="2" />
      {on && <path d={`M${x} ${y - 13}v13l9 6`} fill="none" stroke="#1d1e24" strokeWidth="3" strokeLinecap="round" />}
    </>
  );
}

function AllInOne({ on, changing }: { on: boolean; changing?: Part }) {
  return (
    <>
      <g transform="translate(180 104)"><Shade on={on} /></g>
      <g transform="translate(180 160)">
        <rect x="-78" y="-58" width="156" height="58" rx="8" fill={on ? '#2b9e6b' : gray} stroke="#1d1e24" strokeWidth="2" />
        <Speaker x={-46} on={on} />
        <Dial x={46} y={-29} on={on} />
      </g>
      {changing && <Screwdriver x={{ radio: 134, lamp: 180, clock: 226 }[changing]} y={changing === 'lamp' ? 30 : 128} flat={changing === 'lamp'} />}
    </>
  );
}

/** Its tip points at the part that is being changed. */
const Screwdriver = ({ x, y, flat }: { x: number; y: number; flat: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${flat ? 80 : 40})`} stroke="#1d1e24" strokeWidth="2">
    <path d="M-2.5 0v-30h5v30z" fill="#e9ecef" />
    <rect x="-7" y="-64" width="14" height="36" rx="5" fill="#ff6b6b" />
  </g>
);
