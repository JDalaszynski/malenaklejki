"use client";

import { Redo2, Undo2 } from "lucide-react";

interface HistoryButtonsProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  /** `toolbar` stoi obok przełącznika nad arkuszem, `panel` w panelu wybranej naklejki na telefonie. */
  variant?: "toolbar" | "panel";
}

const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

/** Strzałki „Cofnij" i „Przywróć" dla zmian na arkuszu. */
export function HistoryButtons({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  variant = "toolbar",
}: HistoryButtonsProps) {
  const apple = isApple();
  const actions = [
    {
      label: "Cofnij",
      shortcut: apple ? "⌘Z" : "Ctrl+Z",
      icon: Undo2,
      active: canUndo,
      onClick: onUndo,
    },
    {
      label: "Przywróć",
      shortcut: apple ? "⇧⌘Z" : "Ctrl+Y",
      icon: Redo2,
      active: canRedo,
      onClick: onRedo,
    },
  ];

  return (
    <div
      role="group"
      aria-label="Historia zmian arkusza"
      className={
        variant === "toolbar"
          ? "flex shrink-0 gap-0.5 rounded-2xl border border-[#004749]/10 bg-[#004749]/5 p-1 shadow-[inset_0_1.5px_3px_rgba(0,44,46,0.06)] dark:border-white/10 dark:bg-[#002224]"
          : "flex shrink-0 gap-1.5"
      }
    >
      {actions.map(({ label, shortcut, icon: Icon, active, onClick }) => (
        // `aria-disabled` zamiast `disabled`: po ostatnim cofnięciu przycisk
        // gaśnie, a fokus klawiatury zostaje na miejscu.
        <button
          key={label}
          type="button"
          onClick={active ? onClick : undefined}
          aria-disabled={!active}
          aria-label={label}
          title={`${label} (${shortcut})`}
          className={`flex h-8 w-10 items-center justify-center transition-all sm:w-9 ${
            variant === "toolbar" ? "rounded-xl" : "rounded-full bg-muted"
          } ${
            active
              ? `cursor-pointer text-[#004749] active:scale-90 dark:text-white ${
                  variant === "toolbar"
                    ? "hover:bg-white dark:hover:bg-[#004749]"
                    : "hover:bg-muted/80"
                }`
              : "cursor-default text-muted-foreground/40"
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden />
        </button>
      ))}
    </div>
  );
}
