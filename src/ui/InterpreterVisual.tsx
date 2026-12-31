import { useMessages } from '../store';
import { Compare } from './Compare';
import { Cat, green, ink, Mark, red, Screen } from './pictures';

const Dog = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} stroke={ink} strokeWidth="1.6">
    <ellipse rx="13" ry="13" fill="#e8d5b7" />
    <path d="M-11-8q-9 2-7 16 6 1 8-6zM11-8q9 2 7 16-6 1-8-6z" fill="#8d6e4a" strokeLinejoin="round" />
    <circle cx="-4.5" cy="-2" r="1.4" fill={ink} stroke="none" /><circle cx="4.5" cy="-2" r="1.4" fill={ink} stroke="none" />
    <ellipse cy="4" rx="3.4" ry="2.4" fill={ink} stroke="none" />
  </g>
);

/** A photo search with "not". In the bad design, nothing is found. */
export function InterpreterVisual() {
  const t = useMessages().finder;
  const picture = (understood: boolean, label: string) => (
    <Screen label={label}>
      <rect x="62" y="32" width="236" height="30" rx="15" fill="#f1f4fa" stroke={ink} strokeWidth="1.8" />
      <circle cx="79" cy="46" r="5.5" fill="none" stroke={ink} strokeWidth="2" /><path d="M83 50l5 5" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <text x="97" y="52" fontSize="14.5" fontWeight="600" fill={ink}>cat and not dog</text>
      {[0, 1, 2].map((i) => {
        const shown = understood && i !== 1;
        return (
          <g key={i} transform={`translate(${62 + i * 81} 74)`} opacity={shown ? 1 : 0.35}>
            <rect width="74" height="68" rx="5" fill={['#a5d8ff', '#d8f5a2', '#ffdeeb'][i]} stroke={shown ? green : '#8d93a1'} strokeWidth={shown ? 3 : 1.5} />
            {i === 1 ? <g><Cat x={22} y={40} size={0.95} /><Dog x={53} y={40} size={0.95} /></g> : <Cat x={37} y={40} size={1.35} />}
          </g>
        );
      })}
      <rect x="62" y="154" width="236" height="26" rx="5" fill={understood ? green : red} />
      <text x="74" y="171.5" fontSize="13" fontWeight="700" fill="#fff">{understood ? t.found : t.none}</text>
      <Mark x={284} y={167} ok={understood} />
    </Screen>
  );
  return (
    <Compare
      text={t}
      bad={{
        picture: picture(false, t.badResult), result: t.badResult,
        code: [{ text: "query.split(' and ')" }, { text: "tags.has('cat')" }, { text: "tags.has('not dog')", note: t.asTag, mood: 'bad' }],
      }}
      good={{
        picture: picture(true, t.goodResult), result: t.goodResult,
        code: [{ text: 'new And([' }, { text: "  new Tag('cat')," }, { text: "  new Not(new Tag('dog'))", note: t.opposite, mood: 'good' }, { text: '])' }],
      }}
    />
  );
}
