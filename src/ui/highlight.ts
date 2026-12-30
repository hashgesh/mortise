import hljs from 'highlight.js/lib/core';
import cpp from 'highlight.js/lib/languages/cpp';
import csharp from 'highlight.js/lib/languages/csharp';
import go from 'highlight.js/lib/languages/go';
import java from 'highlight.js/lib/languages/java';
import python from 'highlight.js/lib/languages/python';
import rust from 'highlight.js/lib/languages/rust';
import typescript from 'highlight.js/lib/languages/typescript';

Object.entries({ cpp, csharp, go, java, python, rust, typescript }).forEach(([name, language]) => hljs.registerLanguage(name, language));

/** Highlights the code and splits it into lines. Tags still open at the end of a line are reopened on the next one. */
export function highlightLines(code: string, language: string): string[] {
  let open: string[] = [];
  return hljs.highlight(code.trimEnd(), { language }).value.split('\n').map((line) => {
    const start = open.join('');
    for (const [tag] of line.matchAll(/<span[^>]*>|<\/span>/g)) open = tag === '</span>' ? open.slice(0, -1) : [...open, tag];
    return start + line + '</span>'.repeat(open.length);
  });
}
