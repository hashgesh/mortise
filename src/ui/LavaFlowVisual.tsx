import { useMessages } from '../store';
import { Compare } from './Compare';
import { Banner, ink, Row, Screen } from './pictures';

/** A cart with a coupon from an old campaign. In the bad design, it still works. */
export function LavaFlowVisual() {
  const t = useMessages().campaign;
  const picture = (ok: boolean, label: string) => (
    <Screen label={label}>
      <Row y={36} name={t.item} value="1000 TL" />
      <g transform="translate(110 70)">
        <path d="M0 4a4 4 0 0 1 4-4h132a4 4 0 0 1 4 4v9a6 6 0 0 0 0 12v9a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4v-9a6 6 0 0 0 0-12z" fill={ok ? '#e4e7ee' : '#ffd43b'} stroke={ink} strokeWidth="1.8" />
        <text x="70" y="25" textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>PARTY19</text>
        {ok && <path d="M28 19.5h84" stroke={ink} strokeWidth="2" />}
      </g>
      <Row y={118} name={t.total} value={ok ? '1000 TL' : '500 TL'} bad={!ok} good={ok} bold />
      <Banner ok={ok} text={ok ? t.invalid : t.works} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: '// 2019', note: t.afraid, mood: 'bad' }, { text: "if (coupon == 'PARTY19')" }, { text: '  price *= 0.5' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'coupons = [', note: t.today, mood: 'good' }, { text: "  { code: 'WELCOME'," }, { text: "    until: '2030-12-31' }" }, { text: ']' }],
      }}
    />
  );
}
