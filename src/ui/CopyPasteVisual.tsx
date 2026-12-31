import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Row, Scene } from './pictures';

/** The cart and the payment page of a shop. In the bad design, they show different shipping costs. */
export function CopyPasteVisual() {
  const t = useMessages().delivery;
  const picture = (ok: boolean, label: string) => (
    <Scene label={label}>
      {[t.cart, t.payment].map((title, i) => (
        <g key={title}>
          <rect x={14 + i * 188} y="22" width="144" height="166" rx="12" fill={ink} />
          <rect x={21 + i * 188} y="30" width="130" height="150" rx="6" fill="#fff" />
          <text x={86 + i * 188} y="54" textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>{title}</text>
          <Row x={27 + i * 188} y={72} w={118} name={t.total} value="600" />
          <Row x={27 + i * 188} y={106} w={118} name={t.shipping} value={i === 0 || ok ? '40' : '0'} bad={!ok && i === 1} good={ok} />
          <text x={86 + i * 188} y="164" textAnchor="middle" fontSize="17" fontWeight="700" fill={ok ? green : i === 1 ? red : ink}>{i === 0 || ok ? 640 : 600} TL</text>
        </g>
      ))}
      <text x="180" y="112" textAnchor="middle" fontSize="28" fontWeight="700" fill={ok ? green : red}>{ok ? '=' : '≠'}</text>
      <Mark x={344} y={26} ok={ok} />
    </Scene>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'CartPage:    total >= 750' }, { text: 'PaymentPage: total >= 500', note: t.old, mood: 'bad' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'shipping(total)', note: t.single, mood: 'good' }, { text: 'CartPage:    shipping(600)' }, { text: 'PaymentPage: shipping(600)' }],
      }}
    />
  );
}
