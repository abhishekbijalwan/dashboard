import { useEffect } from "react";

interface KeyboardShortcutsConfig {
  onEscape: () => void;
  onDelete: () => void;
  onSelectAll?: () => void;
  onSave?: () => void;
}

export function useKeyboardShortcuts(config: KeyboardShortcutsConfig): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const isInput =
        target.tagName === "INPUT" || target.tagName === "TEXTAREA";

      if (event.key === "Escape") {
        config.onEscape();
      }

      if ((event.key === "Delete" || event.key === "Backspace") && !isInput) {
        config.onDelete();
      }

      if (event.ctrlKey || event.metaKey) {
        if (event.key === "a" && config.onSelectAll) {
          event.preventDefault();
          config.onSelectAll();
        }
        if (event.key === "s" && config.onSave) {
          event.preventDefault();
          config.onSave();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [config]);
}
