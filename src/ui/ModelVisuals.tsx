import { useMessages } from '../store';
import { Title, Ways } from './PhaseVisuals';
import { Banner, gray, green, ink, Mark, red, Scene, Screen } from './pictures';

/** A child in front of a ticket machine whose screen is too high, or within reach. */
export function WaterfallVisual() {
  const t = useMessages().ticketMachine;
  const picture = (ok: boolean, label: string) => (
    <Scene label={label}>
      <rect y="180" width="360" height="30" fill="#c3cde0" />
      <rect x="196" y="20" width="96" height="160" rx="8" fill="#2440d8" stroke={ink} strokeWidth="2" />
      <text x="244" y={ok ? 46 : 166} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">{t.tickets}</text>
      <g transform={`translate(208 ${ok ? 84 : 30})`}>
        <rect width="72" height="46" rx="4" fill="#fff" stroke={ink} strokeWidth="2" />
        <rect x="8" y="8" width="56" height="12" rx="3" fill="#ffd43b" /><rect x="8" y="26" width="34" height="12" rx="3" fill="#8ce0b8" />
      </g>
      <g transform="translate(140 126)">
        <path d="M-7 26l-3 30M7 26l3 30" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        <path d={ok ? 'M10 4L64-14' : 'M8 2L30-34'} stroke={ink} strokeWidth="6" strokeLinecap="round" />
        <rect x="-13" y="-6" width="26" height="36" rx="10" fill={ok ? '#8ce0b8' : '#ffa8a8'} stroke={ink} strokeWidth="2" />
        <circle cy="-20" r="13" fill="#ffd8a8" stroke={ink} strokeWidth="2" />
        <circle cx="0" cy="-22" r="1.7" fill={ink} /><circle cx="8" cy="-22" r="1.7" fill={ink} />
        <path d={ok ? 'M-1-15q5 5 10 0' : 'M-1-12q5-5 10 0'} fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      </g>
      <text x="16" y="34" fontSize="14" fontWeight="700" fill={ok ? green : red}>{ok ? t.reach : t.high}</text>
      <Mark x={318} y={40} ok={ok} />
    </Scene>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.straight, note: t.untried, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.model, note: t.cardboard, mood: 'good' }, { text: t.then }] }} />
  );
}

/** A recipe read in the kitchen: tiny text to touch, or a big step that is read aloud. */
export function ScrumVisual() {
  const t = useMessages().recipes;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <Title>{t.title}</Title>
      {ok ? (
        <>
          <text x="64" y="92" fontSize="25" fontWeight="800" fill={ink}>{t.step}</text>
          <g transform="translate(78 122)" fill="none" stroke="#2440d8" strokeWidth="3" strokeLinecap="round">
            <path d="M-10-5h6l8-7v24l-8-7h-6z" fill="#2440d8" strokeLinejoin="round" /><path d="M11-6q5 6 0 12M17-11q9 11 0 22" />
          </g>
          <text x="110" y="127" fontSize="14" fontWeight="600" fill={ink}>{t.aloud}</text>
        </>
      ) : (
        <>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x="64" y={64 + i * 11} width={[150, 168, 140, 160, 172, 132, 154][i]} height="3.5" rx="1.5" fill={gray} />)}
          <text x="64" y="149" fontSize="7" fill={ink}>{t.step}</text>
          {[[256, 82, 17], [282, 104, 11], [240, 118, 9], [270, 132, 13]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#f3d9a4" stroke="#b98a3b" strokeWidth="1.5" />)}
        </>
      )}
      <Banner ok={ok} text={ok ? t.works : t.dough} />
    </Screen>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.months, note: t.late, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.first, note: t.heard }, { text: t.second, note: t.fixed, mood: 'good' }] }} />
  );
}

const Bike = ({ x, y, broken }: { x: number; y: number; broken: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="76" height="38" rx="5" fill="#fff" stroke={broken ? red : ink} strokeWidth="1.5" />
    <g fill="none" stroke={broken ? red : green} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="8" /><circle cx={broken ? 62 : 52} cy={broken ? 28 : 24} r="8" strokeDasharray={broken ? '4 3' : undefined} />
      <path d="M24 24l7-13h14l7 13M31 11l7 13h-14M38 24l7-13M29 8h6M45 11l-1-4h5" />
    </g>
  </g>
);

/** The board of a repair shop. Six bikes started, or two in progress and four done. */
export function KanbanVisual() {
  const t = useMessages().bikes;
  const picture = (ok: boolean, label: string) => (
    <Scene label={label}>
      {[t.doing + (ok ? t.limit : ''), t.done].map((name, column) => (
        <g key={column} transform={`translate(${12 + column * 172} 10)`}>
          <rect width="164" height="158" rx="6" fill="#f1f4fa" stroke={ink} strokeWidth="1.5" />
          <text x="82" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>{name}</text>
        </g>
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const done = ok && i >= 2;
        const place = done ? i - 2 : i;
        return <Bike key={i} x={(done ? 189 : 17) + (place % 2) * 79} y={38 + Math.floor(place / 2) * 43} broken={!ok} />;
      })}
      <rect x="12" y="176" width="336" height="27" rx="5" fill={ok ? green : red} />
      <text x="24" y="194" fontSize="13" fontWeight="700" fill="#fff">{ok ? t.ready : t.none}</text>
      <Mark x={333} y={189.5} ok={ok} />
    </Scene>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.sixStarted, note: t.nothingDone, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.atMost, note: t.finishFirst, mood: 'good' }] }} />
  );
}

const Cake = ({ x, y, color }: { x: number; y: number; color: string }) => (
  <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="1.6" strokeLinejoin="round">
    <rect x="-24" y="-4" width="48" height="24" rx="4" fill="#ffd8a8" />
    <path d="M-24 4v-6q0-8 8-8h32q8 0 8 8v6q-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0z" fill={color} />
    <path d="M0-10v-11" /><path d="M0-21q-4-5 0-10 4 5 0 10z" fill="#ffd43b" />
  </g>
);

/** The website of a bakery after an update, with and without its pictures. */
export function CiCdVisual() {
  const t = useMessages().bakery;
  const cakes = [['#f783ac', t.strawberry], ['#a5673f', t.chocolate]];
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <Title>{t.title}</Title>
      {cakes.map(([color, name], i) => (
        <g key={name} transform={`translate(${62 + i * 122} 60)`}>
          <rect width="114" height="64" rx="5" fill={ok ? '#fff0f6' : '#e9ecf2'} stroke={ok ? 'none' : red} strokeWidth="1.5" strokeDasharray="5 4" />
          {ok ? <Cake x={57} y={38} color={color} /> : (
            <g transform="translate(57 32)" fill="none" stroke={gray} strokeWidth="2" strokeLinejoin="round">
              <path d="M-15-12h30v24h-30z" /><path d="M-15 8l9-9 7 7 5-5 9 8" /><path d="M-19 16L19-16" stroke={red} strokeWidth="2.6" strokeLinecap="round" />
            </g>
          )}
          <text x="57" y="80" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={ink}>{name}</text>
        </g>
      ))}
      <Banner ok={ok} text={ok ? t.complete : t.noPictures} />
    </Screen>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.byHand, note: t.skipped, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.pipeline, note: t.always, mood: 'good' }] }} />
  );
}
