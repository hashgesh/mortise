import { useState, type CSSProperties } from 'react';
import type { HelperId, PeopleStory, PersonId, Scene } from '../content/visuals';
import { useMessages } from '../store';

const everyone: PersonId[] = ['customer', 'time', 'log', 'cache', 'core'];
const helpers: HelperId[] = ['time', 'log', 'cache', 'core'];
const WIDTH = 900, HEIGHT = 330, HEAD = 100;
const move = (x: number, y = 0): CSSProperties => ({ transform: `translate(${x}px, ${y}px)` });

export function PeopleStoryView({ story }: { story: PeopleStory }) {
  const t = useMessages();
  const [step, setStep] = useState(0);
  const scene = story.scenes[step];
  const last = step === story.scenes.length - 1;
  return (
    <section className="story" aria-label={t.visual}>
      <Picture story={story} scene={scene} step={step} />
      <div className="telling">
        <p aria-live="polite">{scene.text}{scene.code && <code>{scene.code}</code>}</p>
        <div className="row">
          <button disabled={step === 0} onClick={() => setStep(step - 1)}>{t.previous}</button>
          <button className="primary" onClick={() => setStep(last ? 0 : step + 1)}>{last ? t.replay : t.next}</button>
          <span>{step + 1} / {story.scenes.length}</span>
        </div>
      </div>
    </section>
  );
}

function Picture({ story, scene, step }: { story: PeopleStory; scene: Scene; step: number }) {
  const { people, says } = scene;
  const gap = people.length > 4 ? 188 : 230;
  const place = (id: PersonId) => {
    if (scene.overloaded) return id === 'customer' ? 110 : 560;
    // Someone who is not here yet waits, invisible, where they will step in.
    return (people.length > 4 ? 74 : 105) + Math.max(1, people.indexOf(id)) * gap - (id === 'customer' ? gap : 0);
  };
  const active = says && [says.who, says.to];
  const alone = scene.overloaded && { time: 560, log: 420, cache: 560, core: 700 };
  return (
    <svg className="picture" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={scene.text}>
      {everyone.map((id) => {
        const present = people.includes(id);
        const faded = active && !scene.overloaded && !active.includes(id);
        return (
          <g key={id} className="person" data-person={id} data-hidden={!present || undefined} data-faded={faded || undefined} style={move(place(id))}>
            <path className="shirt" d={`M-38 ${HEAD + 62}v-14a26 26 0 0 1 26-26h24a26 26 0 0 1 26 26v14z`} />
            <circle className="head" cy={HEAD} r="21" />
            <Face mood={scene.asleep === id ? 'asleep' : scene.overloaded && id === 'core' ? 'worried' : 'happy'} />
            {id !== 'customer' && (
              <>
                <rect className="desk" x="-66" y={HEAD + 62} width="132" height="32" rx="4" />
                <text y={HEAD + 83}>{story.sign}</text>
              </>
            )}
            <text className="role" y={id === 'customer' ? HEAD + 84 : 302}>{story.roles[id]}</text>
            {id !== 'customer' && <text className="class" y="322" data-hidden={!scene.code || undefined}>{story.classes[id]}</text>}
          </g>
        );
      })}
      {helpers.map((id) => {
        const lines = scene.papers[id];
        const faded = active && !scene.overloaded && !active.includes(id);
        return (
          <g key={id} className="paper" data-person={id} data-hidden={!lines || undefined} data-faded={faded || undefined} style={move(alone ? alone[id] : place(id), 204)}>
            <rect x="-58" width="116" height="74" rx="3" />
            <path d="M-58 22h116" />
            <text y="16">{story.papers[id]}</text>
            {lines?.map((line, i) => <text key={i} className="line" y={42 + i * 21}>{line}</text>)}
          </g>
        );
      })}
      {says && <Speech key={step} says={says} from={place(says.who)} to={says.to && place(says.to)} />}
    </svg>
  );
}

function Face({ mood }: { mood: 'happy' | 'worried' | 'asleep' }) {
  return (
    <g className="face">
      {mood === 'asleep'
        ? <path d={`M-11 ${HEAD - 3}q4 4 8 0M3 ${HEAD - 3}q4 4 8 0M26 ${HEAD - 20}h9l-9 11h9M42 ${HEAD - 38}h7l-7 9h7`} />
        : <path d={`M-7 ${HEAD - 4}v1M7 ${HEAD - 4}v1`} />}
      <path d={mood === 'worried' ? `M-7 ${HEAD + 11}q7 -7 14 0` : `M-7 ${HEAD + 7}q7 6 14 0`} />
    </g>
  );
}

/** A speech bubble, and an arrow to the person who is spoken to. */
function Speech({ says, from, to }: { says: NonNullable<Scene['says']>; from: number; to?: number }) {
  const width = says.text.length * 8.6 + 28;
  const x = Math.min(WIDTH - 4 - width, Math.max(4, from - width / 2));
  const way = to !== undefined && Math.sign(to - from);
  return (
    <g className="speech">
      <path className="bubble" d={`M${x + 8} 8h${width - 16}a8 8 0 0 1 8 8v26a8 8 0 0 1 -8 8H${from + 9}L${from} 66L${from - 9} 50H${x + 8}a8 8 0 0 1 -8 -8v-26a8 8 0 0 1 8 -8z`} />
      <text x={x + width / 2} y="35">{says.text}</text>
      {way && <path className="arrow" pathLength="1" d={`M${from + way * 46} ${HEAD + 22}H${to! - way * 46}`} />}
      {way && <path className="tip" d={`M${to! - way * 56} ${HEAD + 13}l${way * 10} 9l${way * -10} 9`} />}
    </g>
  );
}
