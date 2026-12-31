import type { ReactNode } from 'react';
import { useMessages } from '../store';
import { Compare, type Side } from './Compare';
import { Banner, Box, gray, green, ink, Mark, red, Row, Scene, Screen } from './pictures';

/** The pictures of the phases of software development. They compare ways of working, not designs. */
export const Ways = ({ text, bad, good }: { text: { example: string; lead: string }; bad: Side; good: Side }) => (
  <Compare text={text} titles={useMessages().visual.ways} bad={bad} good={good} />
);
export const Title = ({ children }: { children: ReactNode }) => <text x="64" y="50" fontSize="16" fontWeight="700" fill={ink}>{children}</text>;

/** An order that is already in the oven. Can it still be canceled? */
export function RequirementsVisual() {
  const t = useMessages().pizza;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <Title>{t.title}</Title>
      <g transform="translate(62 62)">
        <rect width="104" height="80" rx="8" fill="#5c5f69" stroke={ink} strokeWidth="2" />
        <rect x="10" y="20" width="84" height="50" rx="5" fill="#ffd8a8" stroke={ink} strokeWidth="1.5" />
        <circle cx="16" cy="10" r="3.5" fill="#ffd43b" /><circle cx="29" cy="10" r="3.5" fill="#fff" />
        <circle cx="52" cy="46" r="19" fill="#f08c00" stroke={ink} strokeWidth="1.5" /><circle cx="52" cy="46" r="14" fill="#ffe066" />
        {[[46, 40], [58, 43], [50, 53]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.6" fill={red} />)}
      </g>
      <text x="180" y="82" fontSize="13" fontWeight="600" fill={ink}>{t.oven}</text>
      <g transform="translate(180 94)">
        <rect width="116" height="32" rx="6" fill={ok ? '#e9ecf2' : red} />
        <text x="58" y="21" textAnchor="middle" fontSize="13" fontWeight="700" fill={ok ? '#5b5d68' : '#fff'}>{t.button}</text>
      </g>
      {ok && <text x="180" y="142" fontSize="11.5" fill={ink}>{t.late}</text>}
      <Banner ok={ok} text={ok ? t.coming : t.canceled} />
    </Screen>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.vague, note: t.until, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.clear, note: t.testable, mood: 'good' }] }} />
  );
}

/** Exam results at 10:00. Either everything waits for the email, or the email waits in its own queue. */
export function PlanningVisual() {
  const t = useMessages().exam;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <Title>{t.title}</Title>
      {ok ? (
        <>
          <Row y={68} name={t.maths} value="85" good />
          <Row y={102} name={t.history} value="92" good />
          <text x="64" y="145" fontSize="12" fill={ink}>{t.mailLater}</text>
        </>
      ) : (
        <>
          <g transform="translate(180 92)" stroke={gray} strokeWidth="5" strokeLinecap="round">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => <path key={a} d="M0-13v-9" transform={`rotate(${a})`} opacity={0.25 + i * 0.1} />)}
          </g>
          <text x="180" y="140" textAnchor="middle" fontSize="13" fill={ink}>{t.waiting}</text>
        </>
      )}
      <Banner ok={ok} text={ok ? t.open : t.down} />
    </Screen>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.chain, note: t.allWait, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.direct }, { text: t.queue, note: t.apart, mood: 'good' }] }} />
  );
}

/** The same screen changed by two people. In the bad case, a button got lost in the merge. */
export function DevelopmentVisual() {
  const t = useMessages().merge;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <Title>{t.title}</Title>
      <Row y={64} name={t.name} value="Ada" />
      <Row y={96} name={t.photo} value={t.byAda} good />
      <g transform="translate(62 128)">
        <rect width="236" height="22" rx="5" fill={ok ? '#2440d8' : '#ffe3e3'} stroke={ok ? 'none' : red} strokeWidth="1.5" strokeDasharray={ok ? undefined : '5 4'} />
        <text x="118" y="15.5" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={ok ? '#fff' : red}>{ok ? t.save : t.missing}</text>
      </g>
      <Banner ok={ok} text={ok ? t.both : t.lost} />
    </Screen>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.late, note: t.conflicts, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.daily, note: t.reviewed, mood: 'good' }] }} />
  );
}

/** A gate on a bus: the balance is exactly the fare. */
export function TestingVisual() {
  const t = useMessages().gate;
  const picture = (ok: boolean, label: string) => (
    <Scene label={label}>
      <rect y="176" width="360" height="34" fill="#c3cde0" />
      <rect x="150" y="70" width="46" height="106" rx="6" fill="#5c5f69" stroke={ink} strokeWidth="2" />
      <rect x="156" y="78" width="34" height="24" rx="3" fill={ok ? green : red} />
      <path d={ok ? 'M165 90l6 6 10-11' : 'M166 84l14 13M180 84l-14 13'} fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d={ok ? 'M196 122l22 40' : 'M196 122h82'} stroke={ink} strokeWidth="9" strokeLinecap="round" />
      <path d={ok ? 'M196 122l22 40' : 'M196 122h82'} stroke="#ffd43b" strokeWidth="5" strokeLinecap="round" />
      <g transform={`translate(${ok ? 292 : 104} 104)`}>
        <path d="M-8 34l-5 38M8 34l5 38" stroke={ink} strokeWidth="7" strokeLinecap="round" />
        <rect x="-15" y="-6" width="30" height="46" rx="11" fill={ok ? '#8ce0b8' : '#ffa8a8'} stroke={ink} strokeWidth="2" />
        <circle cy="-24" r="15" fill="#ffd8a8" stroke={ink} strokeWidth="2" />
        <circle cx="-5" cy="-26" r="1.8" fill={ink} /><circle cx="5" cy="-26" r="1.8" fill={ink} />
        <path d={ok ? 'M-6-19q6 6 12 0' : 'M-6-15q6-6 12 0'} fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      </g>
      <Box x={14} y={14} w={150} h={30} text={`${t.balance}: 20`} />
      <Box x={196} y={14} w={150} h={30} text={`${t.fare}: 20`} />
      <Mark x={ok ? 330 : 66} y={74} ok={ok} />
    </Scene>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: '50 ✓   5 ✓' }, { text: '20 ?', note: t.untried, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: '19 ✓   20 ✓   21 ✓', note: t.limit, mood: 'good' }] }} />
  );
}

/** Fifty phones. The new version reached all of them, or only one. */
export function ReleaseVisual() {
  const t = useMessages().rollout;
  const picture = (ok: boolean, label: string) => (
    <Scene label={label}>
      {Array.from({ length: 50 }, (_, i) => {
        const broken = !ok || i === 23;
        return (
          <g key={i} transform={`translate(${26 + (i % 10) * 32} ${14 + Math.floor(i / 10) * 32})`}>
            <rect width="18" height="27" rx="3.5" fill={ink} />
            <rect x="2.5" y="3" width="13" height="19" fill={broken ? '#ffa8a8' : '#b2f2d0'} />
            <path d={broken ? 'M6 9l6 7M12 9l-6 7' : 'M5.5 12.5l3 3 5-6'} fill="none" stroke={broken ? red : green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      <rect x="20" y="177" width="320" height="26" rx="5" fill={ok ? green : red} />
      <text x="32" y="194.5" fontSize="13" fontWeight="700" fill="#fff">{ok ? t.caught : t.everyone}</text>
      <Mark x={326} y={190} ok={ok} />
    </Scene>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.all, note: t.noWayBack, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.few }, { text: t.undo, note: t.minutes, mood: 'good' }] }} />
  );
}

/** A weather app whose map comes from another service. */
export function MaintenanceVisual() {
  const t = useMessages().weather;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <text x="64" y="46" fontSize="15" fontWeight="700" fill={ink}>{t.title}</text>
      <g transform="translate(62 56)">
        <rect width="236" height="90" rx="6" fill={ok ? '#a5d8ff' : '#e9ecf2'} stroke={ok ? ink : gray} strokeWidth="1.5" strokeDasharray={ok ? undefined : '6 5'} />
        {ok ? (
          <>
            <path d="M20 52q10-26 44-24t60-8 78 14 12 34-54 14-74-2-66-28z" fill="#b2f2bb" stroke={ink} strokeWidth="1.5" />
            <circle cx="70" cy="46" r="10" fill="#ffd43b" stroke={ink} strokeWidth="1.5" />
            <g transform="translate(160 44)"><path d="M-16 7a8 8 0 0 1 3-15 11 11 0 0 1 20-1 8 8 0 0 1 6 16z" fill="#fff" stroke={ink} strokeWidth="1.5" /><path d="M-8 12l-3 7M1 12l-3 7M10 12l-3 7" stroke="#2440d8" strokeWidth="2.4" strokeLinecap="round" /></g>
          </>
        ) : <text x="118" y="50" textAnchor="middle" fontSize="14" fontWeight="600" fill="#5b5d68">{t.empty}</text>}
      </g>
      <Banner ok={ok} text={ok ? t.fine : t.closed} />
    </Screen>
  );
  return (
    <Ways text={t}
      bad={{ picture: picture(false, t.badResult), result: t.badResult, code: [{ text: t.warning, note: t.unread, mood: 'bad' }] }}
      good={{ picture: picture(true, t.goodResult), result: t.goodResult, code: [{ text: t.warning }, { text: t.listed, note: t.early, mood: 'good' }] }} />
  );
}
