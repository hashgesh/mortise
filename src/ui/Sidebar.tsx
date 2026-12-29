import { useState, type RefObject } from 'react';
import { tracks } from '../content';
import type { Topic } from '../content/types';
import { useMessages, useStore } from '../store';

/** Turkish lowercase turns I into ı, so both are treated as i. Otherwise BUILDER would not find Builder. */
const fold = (text: string) => text.toLocaleLowerCase('tr').replaceAll('ı', 'i');

interface Props { current: string; searchRef: RefObject<HTMLInputElement | null>; onOpen: (id: string) => void }

export function Sidebar({ current, searchRef, onOpen }: Props) {
  const { locale, learned, practiced } = useStore();
  const t = useMessages();
  const [query, setQuery] = useState('');
  const matches = (...text: string[]) => fold(text.join(' ')).includes(fold(query.trim()));
  // Searching for a group name, such as "behavioral", lists everything in it.
  const filter = <T extends { name: string; topics: Topic[]; upcoming: string[] }>(x: T, family = '') => ({
    ...x,
    topics: x.topics.filter((y) => matches(family, y.name, y.short, y.summary)),
    upcoming: x.upcoming.filter((name) => matches(family, name)),
  });
  const filled = (x: { topics: Topic[]; upcoming: string[] }) => x.topics.length + x.upcoming.length > 0;
  const visible = tracks[locale]
    .map((track) => ({ ...filter(track), groups: track.groups?.map((g) => filter(g, g.name)).filter(filled) }))
    .filter((track) => (track.groups ? track.groups.length > 0 : filled(track)));
  const first = visible.flatMap((track) => track.groups?.flatMap((g) => g.topics) ?? track.topics)[0];

  const list = ({ topics, upcoming }: { topics: Topic[]; upcoming: string[] }) => (
    <>
      {topics.map((x) => (
        <button key={x.id} aria-current={x.id === current ? 'page' : undefined} title={x.summary} onClick={() => onOpen(x.id)}>
          <span>{x.name}</span>
          {learned[x.id] && <small>{practiced[x.id] ? t.practiced : t.learned}</small>}
        </button>
      ))}
      {upcoming.length > 0 && (
        <details className="upcoming" open={query.trim() !== ''}>
          <summary>{t.upcoming} {upcoming.length}</summary>
          {upcoming.map((name) => <span key={name}>{name}</span>)}
        </details>
      )}
    </>
  );

  return (
    <nav className="sidebar" aria-label={t.topics}>
      <input
        id="search" ref={searchRef} type="search" placeholder={`${t.search} (Ctrl+K)`} aria-label={t.search} value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setQuery('');
          if (e.key === 'Enter' && first) { onOpen(first.id); setQuery(''); e.currentTarget.blur(); }
        }}
      />
      <div className="tree">
        {visible.map((track) => (
          <details key={track.id} open>
            <summary>{track.name}</summary>
            {track.groups ? track.groups.map((g) => (
              <details key={g.id} className="group" open>
                <summary title={g.summary}>{g.name}</summary>
                {list(g)}
              </details>
            )) : list(track)}
          </details>
        ))}
        {visible.length === 0 && <p>{t.noResults}</p>}
      </div>
    </nav>
  );
}
