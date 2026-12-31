import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, Scene } from './pictures';

/** A washer and a kettle in one house. In the bad design, both run and the lights go out. */
export function MediatorVisual() {
  const t = useMessages().power;
  const picture = (managed: boolean, label: string) => {
    const wall = managed ? '#fff3bf' : '#3b3f4c';
    const text = managed ? ink : '#fff';
    const line = managed ? ink : '#c5cede';
    return (
      <Scene label={label}>
        <rect x="14" y="12" width="332" height="186" rx="8" fill={wall} stroke={ink} strokeWidth="2.5" />
        <path d="M180 13v16" stroke={line} strokeWidth="2" />
        <path d="M164 45q0-16 16-16t16 16z" fill={managed ? '#ffd43b' : '#5b616e'} stroke={line} strokeWidth="2" />
        <g transform="translate(34 78)">
          <rect width="76" height="78" rx="6" fill="#fff" stroke={line} strokeWidth="2.5" />
          <path d="M8 13h26" stroke={ink} strokeWidth="3" /><circle cx="60" cy="13" r="4" fill={managed ? green : '#8d93a1'} />
          <circle cx="38" cy="47" r="23" fill="#d0ebff" stroke={ink} strokeWidth="2.5" />
          <path d="M18 50q10-8 20 0t20 0" fill="none" stroke="#1c7ed6" strokeWidth="3" />
        </g>
        <text x="72" y="174" textAnchor="middle" fontSize="13" fontWeight="700" fill={text}>{t.washer}</text>
        <text x="72" y="190" textAnchor="middle" fontSize="12" fill={text}>2200 W</text>
        <g transform="translate(256 92)">
          <path d="M12 0h36l8 62H4z" fill={managed ? '#ced4da' : '#ff8787'} stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M49 10q24 0 14 42M12 8L0 16l7 10" fill="none" stroke={line} strokeWidth="4" strokeLinecap="round" />
          <path d="M20 0q10-10 20 0" fill={ink} stroke={line} strokeWidth="2" />
        </g>
        <text x="288" y="174" textAnchor="middle" fontSize="13" fontWeight="700" fill={text}>{t.kettle}</text>
        <text x="288" y="190" textAnchor="middle" fontSize="12" fill={text}>{managed ? t.waiting : '2000 W'}</text>
        {managed ? (
          <g>
            <path d="M112 114h36M250 114h-38" stroke={ink} strokeWidth="2.5" />
            <rect x="148" y="84" width="64" height="62" rx="6" fill="#fff" stroke={ink} strokeWidth="2.5" />
            <text x="180" y="105" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>{t.panel}</text>
            <text x="180" y="121" textAnchor="middle" fontSize="12" fill={green} fontWeight="700">2200 /</text>
            <text x="180" y="136" textAnchor="middle" fontSize="12" fill={ink}>3500 W</text>
          </g>
        ) : (
          <g>
            <path d="M188 62l-22 32h15l-7 26 25-35h-15z" fill="#ffd43b" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
            <text x="180" y="142" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffc9c9">{t.blown}</text>
            <text x="180" y="159" textAnchor="middle" fontSize="12" fill="#fff">4200 W</text>
          </g>
        )}
        <Mark x={344} y={16} ok={managed} />
      </Scene>
    );
  };
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'Kettle.start() {' }, { text: '  if (!oven.on) on = true', note: t.knows, mood: 'bad' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'Kettle.start() {' }, { text: '  panel.request(this)', note: t.asks, mood: 'good' }, { text: '}' }],
      }}
    />
  );
}
