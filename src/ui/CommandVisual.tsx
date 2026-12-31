import { useMessages } from '../store';
import { Compare } from './Compare';
import { green, ink, Mark, red, Screen } from './pictures';

/** A shopping list after pressing undo. In the bad design, the deleted item stays away. */
export function CommandVisual() {
  const t = useMessages().shopping;
  const picture = (works: boolean, label: string) => (
    <Screen label={label}>
      <text x="64" y="47" fontSize="16" fontWeight="700" fill={ink}>{t.example}</text>
      <g transform="translate(212 31)">
        <rect width="86" height="24" rx="5" fill="#2340d9" />
        <path d="M18 8l-6 4 6 4M12 12h9a4 4 0 0 1 0 8" transform="translate(-2 -2)" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="54" y="16.5" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">{t.undo}</text>
      </g>
      {t.items.map((item, i) => {
        const lost = !works && i === 0;
        return (
          <g key={item} transform={`translate(62 ${66 + i * 28})`}>
            <rect width="236" height="24" rx="5" fill={lost ? '#ffe3e3' : works && i === 0 ? '#d8f3e3' : '#f1f4fa'} stroke={lost ? red : 'none'} strokeDasharray={lost ? '5 4' : undefined} strokeWidth="1.5" />
            {!lost && <circle cx="14" cy="12" r="5" fill="none" stroke={ink} strokeWidth="1.5" />}
            {!lost && <text x="28" y="17" fontSize="13" fill={ink}>{item}</text>}
          </g>
        );
      })}
      <rect x="62" y="154" width="236" height="26" rx="5" fill={works ? green : red} />
      <text x="74" y="171.5" fontSize="13" fontWeight="700" fill="#fff">{works ? t.back : t.nothing}</text>
      <Mark x={284} y={167} ok={works} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: 'undo() {' }, { text: '  if (lastAdded)', note: t.onlyAdd, mood: 'bad' }, { text: '    items.pop()' }, { text: '}' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'class Remove {' }, { text: '  run()  { items.remove(i) }' }, { text: '  undo() { items.insert(i) }', note: t.puts, mood: 'good' }, { text: '}' }, { text: 'history.undo()' }],
      }}
    />
  );
}
