import { useMessages } from '../store';
import { Compare } from './Compare';

/** Only the language of the receipt changes. In the bad design, the sum reads the printed text and goes wrong. */
export function SrpVisual() {
  const t = useMessages().receipt;
  return (
    <Compare
      lead={t.lead}
      rule={t.rule}
      bad={{
        picture: <Checkout total="6,050.00" paid="6.050,00" label={t.badResult} paidLabel={t.paid} wrong />,
        result: t.badResult,
        code: [
          { text: 'class Receipt {' }, { text: '  print()', note: t.changed },
          { text: '  total()', note: t.broken, mood: 'bad' }, { text: '  pay()', note: t.broken, mood: 'bad' }, { text: '}' },
        ],
      }}
      good={{
        picture: <Checkout total="60.50" paid="60,50" label={t.goodResult} paidLabel={t.paid} />,
        result: t.goodResult,
        code: [
          { text: 'class ReceiptView { print() }', note: t.changed },
          { text: 'class Bill { total() }', note: t.same, mood: 'good' }, { text: 'class Payment { pay() }', note: t.same, mood: 'good' },
        ],
      }}
    />
  );
}

function Checkout({ total, paid, label, paidLabel, wrong }: { total: string; paid: string; label: string; paidLabel: string; wrong?: boolean }) {
  const ink = '#1d1e24', mark = wrong ? '#c92a2a' : '#0b6b4a';
  return (
    <svg viewBox="0 0 360 210" role="img" aria-label={label}>
      <rect width="360" height="210" fill="#dfe7f5" />
      <path d="M24 16h166v172l-14-9-14 9-14-9-14 9-13-9-14 9-14-9-14 9-14-9-14 9-14-9-13 9z" fill="#fff" stroke={ink} strokeWidth="2" />
      <g fontFamily="var(--mono)" fontSize="15" fill={ink}>
        <text x="107" y="42" textAnchor="middle" fontWeight="700">RECEIPT</text>
        <text x="36" y="74">Milk</text><text x="178" y="74" textAnchor="end">40.50</text>
        <text x="36" y="98">Bread</text><text x="178" y="98" textAnchor="end">20.00</text>
        <path d="M36 112h142" stroke={ink} strokeDasharray="4 4" />
        <g fontWeight="700" fill={mark}><text x="36" y="138">TOTAL</text><text x="178" y="138" textAnchor="end">{total}</text></g>
      </g>
      <rect x="216" y="16" width="122" height="178" rx="14" fill={ink} />
      <rect x="224" y="30" width="106" height="150" rx="6" fill="#fff" />
      <circle cx="277" cy="72" r="24" fill={mark} />
      <path d={wrong ? 'M277 58v17M277 84v1' : 'M265 72l9 9 16-18'} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="277" y="122" textAnchor="middle" fontSize="13" fill={ink}>{paidLabel}</text>
      <text x="277" y="148" textAnchor="middle" fontSize="18" fontWeight="700" fill={mark}>{paid} ₺</text>
    </svg>
  );
}
