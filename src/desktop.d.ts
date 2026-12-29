interface Window {
  /** Yalnızca Electron içinde vardır (desktop/preload.cjs). */
  desktop?: {
    onCommand(run: (command: string) => void): () => void;
    onThemes(run: (files: { file: string; text: string }[]) => void): () => void;
    openThemeFolder(): void;
    setLocale(locale: string): void;
    setTheme(theme: { theme: string; base: string; background?: string }): void;
    setThemeList(list: { id: string; name: string }[]): void;
  };
}
