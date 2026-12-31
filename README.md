<div align="center">
  <img src="assets/banner.svg" width="800" alt="mortise — learn SOLID, design patterns and antipatterns"/>
</div>

A desktop app for learning, practising and testing your knowledge of SOLID principles, design patterns, antipatterns and the software development life cycle (SDLC).

## Features

- **Lessons** on the five SOLID principles, all 23 classic design patterns, nine antipatterns, and the phases and ways of working in software development.
  - Creational: Factory Method, Abstract Factory, Builder, Prototype, Singleton
  - Structural: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy
  - Behavioral: Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor
  - Antipatterns: God Object, Spaghetti Code, Golden Hammer, Lava Flow, Copy-Paste Programming, Singleton Addiction, Premature Optimization, Anemic Domain Model, Magic Numbers
  - Development process: Requirements, Design, Development, Testing, Release, Maintenance, Waterfall, Scrum, Kanban, CI/CD
- **Drawn examples** for every topic: the same request met by a bad design and by the right one, side by side.
- **Code samples** for every lesson on principles, patterns and antipatterns, before and after, in Java, C#, TypeScript, Python, Go, C++ and Rust.
- **Quizzes** for each lesson.
- **Hands-on exercises** in TypeScript for all five SOLID principles, all 23 design patterns and all nine antipatterns: refactor the code, then handle a new feature request. Your code is compiled, tested and checked for structure inside the app.
- **Sorting exercises** for the development process: decide what to do in a realistic situation, then handle an unexpected turn.
- **Interface in English and Turkish.**
- **Themes:** system, light, dark, sepia, high contrast, or your own JSON file.

## Download

Get the latest version for Windows, macOS or Linux from the [releases page](https://github.com/hashgesh/mortise/releases/latest). The packages are not signed, so Windows and macOS show a warning when you first open the app.

## Run from source

Requires a recent version of Node.js.

```sh
npm install
npm run desktop
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server (runs in the browser) |
| `npm run build` | Type-check and build into `dist/` |
| `npm run desktop` | Build and open the desktop window |
| `npm test` | Run the tests |
| `npm run check:samples` | Run the lesson samples through their compilers and interpreters |
| `npm run package` | Build a desktop package into `release/` |

## Custom themes

Put a `.json` file in `~/.mortise/themes/` (on Windows, `C:\Users\<you>\.mortise\themes\`). It appears in the theme list, and changes apply as soon as you save the file. The **Theme folder** button in the status bar opens this folder.

```json
{
  "$schema": "../theme.schema.json",
  "name": "My theme",
  "base": "dark",
  "colors": { "background": "#10231f", "text": "#e4f1ea", "accent": "#f2a65a" },
  "syntax": { "keyword": "#f2a65a" }
}
```

Colors you leave out come from `base` (`light` or `dark`). See the [example theme](desktop/example-theme.json) and the [schema](desktop/theme.schema.json) for all fields.

## Releasing

Change the version with `npm version <version> --no-git-tag-version` and push to `main`. CI builds the packages for all three systems, opens each one to check it, and creates the release.

## Project structure

- `src/content`: lessons and code samples. To add a lesson, write its text in `lessons.ts` and `lessons.en.ts`, add `bad` and `good` samples for each language under `samples/<topic>/`, and register it in `index.ts`.
- `src/engine`: compiles, tests and inspects the user's code in a Web Worker.
- `src/i18n`: interface text.
- `src/ui`: topic tree and the lesson, example, code, quiz and exercise views. The drawn examples are the `*Visual.tsx` files, listed in `examples.ts`.
- `desktop`: Electron window, menu, shortcuts and theme files.

All lessons and code samples are original. External sources are only linked for further reading.

## License

MIT. See [LICENSE](LICENSE).
