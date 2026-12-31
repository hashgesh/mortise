import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Scene } from './pictures';

/** A hotel room after the guest has left. In the bad design, the old key card still opens the door. */
export function FacadeVisual() {
  const t = useMessages().hotel;
  const picture = (open: boolean, label: string) => {
    const color = open ? green : red;
    return (
      <Scene label={label}>
        <rect x="52" y="16" width="112" height="178" fill={open ? '#ffd43b' : '#a7793f'} stroke={ink} strokeWidth="3" />
        {open && <path d="M52 16l46 14v174l-46-10z" fill="#a7793f" stroke={ink} strokeWidth="3" strokeLinejoin="round" />}
        <text x={open ? 74 : 108} y={open ? 84 : 72} textAnchor="middle" fontSize={open ? 15 : 24} fontWeight="700" fill="#fff">204</text>
        <circle cx={open ? 89 : 150} cy="116" r="5" fill="#ffd43b" stroke={ink} strokeWidth="2" />
        <rect x="186" y="28" width="150" height="54" rx="8" fill={ink} />
        <circle cx="206" cy="55" r="8" fill={color} stroke="#fff" strokeWidth="2" />
        <text x="222" y="60" fontSize="14" fontWeight="700" fill="#fff">{open ? t.opened : t.refused}</text>
        <g transform="translate(196 108) rotate(-6 60 36)">
          <rect width="124" height="68" rx="8" fill="#fff" stroke={ink} strokeWidth="2" />
          <rect y="12" width="124" height="13" fill={ink} />
          <text x="12" y="51" fontSize="14" fontWeight="700" fill={ink}>{t.oldCard}</text>
        </g>
        <Mark x={334} y={28} ok={!open} />
      </Scene>
    );
  };
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(true, t.badResult), result: t.badResult,
        code: [
          { text: 'class MobileApp {' }, { text: '  bill.close(room)' }, { text: '  // keys.disable(room)', note: t.missing, mood: 'bad' },
          { text: '  cleaning.request(room)' }, { text: '}' },
        ],
      }}
      good={{
        picture: picture(false, t.goodResult), result: t.goodResult,
        code: [
          { text: 'class Hotel {' }, { text: '  checkOut(room)', note: t.steps, mood: 'good' }, { text: '}' }, { text: 'reception: hotel.checkOut(204)' }, { text: 'mobileApp: hotel.checkOut(204)' },
        ],
      }}
    />
  );
}
