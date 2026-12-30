import { useMessages } from '../store';
import { Compare } from './Compare';
import { Box, green, ink, Mark, red, Scene } from './pictures';

/** Three tests and the tax rate. In the bad design, the first test changes the rate for the others too. */
export function SingletonVisual() {
  const t = useMessages().settings;
  const test = (i: number, ok: boolean) => (
    <g key={i}>
      <Box x={18 + i * 114} y={144} w={96} h={40} text={`${t.test} ${i + 1}`} bad={!ok} />
      <Mark x={112 + i * 114} y={146} ok={ok} />
    </g>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: (
          <Scene label={t.badResult}>
            <path d="M66 144V108H294v36M180 80v64" fill="none" stroke={red} strokeWidth="3" />
            <rect x="110" y="22" width="140" height="66" rx="8" fill="#fff" stroke={red} strokeWidth="3" />
            <text x="180" y="46" textAnchor="middle" fontSize="13" fontWeight="600" fill={ink}>{t.tax}</text>
            <text x="180" y="76" textAnchor="middle" fontSize="23" fontWeight="700" fill={red}>{t.percent(0)}</text>
            {[true, false, false].map((ok, i) => test(i, ok))}
          </Scene>
        ),
        result: t.badResult,
        code: [
          { text: 'class Invoice {' }, { text: '  total(net) {' }, { text: '    Settings.get().taxRate …', note: t.hidden, mood: 'bad' }, { text: '  }' }, { text: '}' },
        ],
      }}
      good={{
        picture: (
          <Scene label={t.goodResult}>
            {[0, 20, 20].map((rate, i) => (
              <g key={i}>
                <path d={`M${66 + i * 114} 84v60`} stroke={green} strokeWidth="3" />
                <rect x={18 + i * 114} y="26" width="96" height="62" rx="8" fill="#fff" stroke={ink} strokeWidth="2" />
                <text x={66 + i * 114} y="48" textAnchor="middle" fontSize="12" fontWeight="600" fill={ink}>{t.tax}</text>
                <text x={66 + i * 114} y="76" textAnchor="middle" fontSize="21" fontWeight="700" fill={green}>{t.percent(rate)}</text>
                {test(i, true)}
              </g>
            ))}
          </Scene>
        ),
        result: t.goodResult,
        code: [
          { text: 'class Invoice {' }, { text: '  constructor(settings)', note: t.open, mood: 'good' }, { text: '}' }, { text: 'new Invoice(new Settings(0.20))' },
        ],
      }}
    />
  );
}
