import { useState, type RefObject } from 'react';
import { tracks } from '../content';
import { useMessages, useStore } from '../store';

interface Props { current: string; searchRef: RefObject<HTMLInputElement | null>; onOpen: (id: string) => void }

export function Sidebar({ current, searchRef, onOpen }: Props) {
  const { locale, learned, practiced } = useStore();
  const t = useMessages();
  const [query, setQuery] = useState('');
  const matches = (...text: string[]) => text.join(' ').toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale));
  const groups = tracks[locale]
    .map((track) => ({
      ...track,
      topics: track.topics.filter((x) => matches(x.name, x.short, x.summary)),
      upcoming: track.upcoming.filter((name) => matches(name)),
    }))
    .filter((track) => track.topics.length + track.upcoming.length > 0);
  const first = groups.flatMap((g) => g.topics)[0];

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
        {groups.map((track) => (
          <details key={track.id} open>
            <summary>{track.name}</summary>
            {track.topics.map((x) => (
              <button key={x.id} aria-current={x.id === current ? 'page' : undefined} title={x.summary} onClick={() => onOpen(x.id)}>
                <span>{x.name}</span>
                {learned[x.id] && <small>{practiced[x.id] ? t.practiced : t.learned}</small>}
              </button>
            ))}
            {track.upcoming.length > 0 && (
              <details className="upcoming" open={query.trim() !== ''}>
                <summary>{t.upcoming} {track.upcoming.length}</summary>
                {track.upcoming.map((name) => <span key={name}>{name}</span>)}
              </details>
            )}
          </details>
        ))}
        {groups.length === 0 && <p>{t.noResults}</p>}
      </div>
    </nav>
  );
}
