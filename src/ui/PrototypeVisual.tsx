import { useMessages } from '../store';
import { Compare } from './Compare';
import { ink, Mark, red, Scene } from './pictures';

/** A slide and its copy. A line is added to the copy; in the bad design it also shows up in the original. */
export function PrototypeVisual() {
  const t = useMessages().slides;
  const slide = (x: number, name: string, added: 'none' | 'wanted' | 'unwanted') => (
    <g transform={`translate(${x} 0)`}>
      <text y="34" fontSize="14" fontWeight="700" fill={ink}>{name}</text>
      <rect y="44" width="152" height="136" rx="8" fill="#fff" stroke={added === 'unwanted' ? red : ink} strokeWidth={added === 'unwanted' ? 3 : 2} />
      <text x="14" y="72" fontSize="16" fontWeight="700" fill={ink}>{t.title}</text>
      {t.lines.map((line, i) => <text key={line} x="14" y={98 + i * 24} fontSize="14" fill={ink}>• {line}</text>)}
      {added !== 'none' && (
        <>
          <rect x="8" y="136" width="136" height="28" rx="5" fill={added === 'wanted' ? '#ffd43b' : '#ffe3e3'} />
          <text x="14" y="155" fontSize="14" fontWeight="700" fill={added === 'wanted' ? ink : red}>• {t.added}</text>
        </>
      )}
      <Mark x={148} y={48} ok={added !== 'unwanted'} />
    </g>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: <Scene label={t.badResult}>{slide(18, t.original, 'unwanted')}{slide(190, t.copy, 'wanted')}</Scene>,
        result: t.badResult,
        code: [{ text: 'copy.title = slide.title' }, { text: 'copy.lines = slide.lines', note: t.shared, mood: 'bad' }],
      }}
      good={{
        picture: <Scene label={t.goodResult}>{slide(18, t.original, 'none')}{slide(190, t.copy, 'wanted')}</Scene>,
        result: t.goodResult,
        code: [{ text: 'copy() {' }, { text: '  copy.title = title' }, { text: '  copy.lines = [...lines]', note: t.own, mood: 'good' }, { text: '}' }],
      }}
    />
  );
}
