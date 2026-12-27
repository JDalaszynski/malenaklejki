import type { PublicSheetLayout } from "@/lib/sheets/types";
import type { PlacedSticker } from "@/types/creator";

/**
 * Historia zmian arkusza w kreatorze: cofnij i przywróć.
 *
 * Same czyste funkcje, bez Reacta. Stan trzyma `useSheetHistory`, a kreator
 * zmienia arkusz wyłącznie przez niego, więc każda akcja (także dopisana
 * w przyszłości) trafia do historii bez dodatkowego kodu.
 */

/** Wszystko, co cofamy naraz. */
export interface SheetSnapshot {
  stickers: PlacedSticker[];
  /** Gotowy zestaw, z którego powstał arkusz. Od niego zależą zwroty i raport sprzedaży. */
  readySheet: PublicSheetLayout | null;
  /** Zaznaczenie nie jest osobnym krokiem, ale wraca razem z cofniętą zmianą. */
  selectedStickerId: string | null;
}

export interface SheetHistory {
  past: SheetSnapshot[];
  present: SheetSnapshot;
  future: SheetSnapshot[];
  /**
   * Znacznik trwającego gestu (przeciąganie, suwak). Zmiany z tym samym
   * znacznikiem składają się na jeden krok, a nie na sto.
   */
  gesture: string | null;
}

/** Ile kroków wstecz pamiętamy. Kroki dzielą te same obiekty naklejek, więc są lekkie. */
export const MAX_HISTORY_STEPS = 100;

export function startHistory(sheet?: Partial<SheetSnapshot>): SheetHistory {
  return {
    past: [],
    present: { stickers: [], readySheet: null, selectedStickerId: null, ...sheet },
    future: [],
    gesture: null,
  };
}

/**
 * Czy dwa układy wyglądają tak samo. Bez wielokątów obrysu, bo te przeliczają
 * się same i nie są niczyją zmianą.
 */
export function isSameLayout(a: PlacedSticker[], b: PlacedSticker[]): boolean {
  if (a === b) return true;
  if (a.length !== b.length) return false;
  return a.every((s, i) => {
    const o = b[i];
    return (
      s === o ||
      (s.id === o.id &&
        s.imageUrl === o.imageUrl &&
        Math.round(s.x * 100) === Math.round(o.x * 100) &&
        Math.round(s.y * 100) === Math.round(o.y * 100) &&
        s.widthCm === o.widthCm &&
        s.heightCm === o.heightCm &&
        (s.rotation || 0) === (o.rotation || 0) &&
        s.cutLineType === o.cutLineType)
    );
  });
}

function isSameSheet(a: SheetSnapshot, b: SheetSnapshot): boolean {
  return a.readySheet === b.readySheet && isSameLayout(a.stickers, b.stickers);
}

/** Zmiana arkusza. Nowy krok powstaje tylko wtedy, gdy coś naprawdę się zmieniło. */
export function changeSheet(
  history: SheetHistory,
  change: Partial<SheetSnapshot>,
  gesture: string | null = null,
): SheetHistory {
  const { past, present } = history;
  const next = { ...present, ...change };

  if (isSameSheet(present, next)) return { ...history, present: next };
  if (gesture && gesture === history.gesture) {
    return { ...history, present: next, future: [] };
  }
  return {
    past: [...past, present].slice(-MAX_HISTORY_STEPS),
    present: next,
    future: [],
    gesture,
  };
}

/** Koniec gestu. Naklejka odłożona dokładnie tam, skąd ją wzięto, nie zostawia kroku. */
export function endGesture(history: SheetHistory): SheetHistory {
  if (!history.gesture) return history;
  const { past, present } = history;
  const before = past[past.length - 1];
  return {
    ...history,
    past: before && isSameSheet(before, present) ? past.slice(0, -1) : past,
    gesture: null,
  };
}

/** Zmiana jednej naklejki; `stickers` to cały arkusz z tego samego kroku. */
export type StickerPatch = (
  sticker: PlacedSticker,
  stickers: PlacedSticker[],
) => PlacedSticker;

/**
 * Poprawka, której nie zrobił klient (obrys policzony w tle). Wchodzi do
 * wszystkich zapamiętanych kroków, bo inaczej cofnięcie przywróciłoby naklejkę
 * bez obrysu albo z obrysem dla innego rozmiaru, a z niego powstaje linia
 * dla plotera. `patch` oddaje tę samą naklejkę, gdy poprawka jej nie dotyczy.
 */
export function patchHistory(
  history: SheetHistory,
  patch: StickerPatch,
): SheetHistory {
  let changed = false;
  const patchSnapshot = (snapshot: SheetSnapshot): SheetSnapshot => {
    let touched = false;
    const stickers = snapshot.stickers.map((s) => {
      const next = patch(s, snapshot.stickers);
      if (next !== s) touched = true;
      return next;
    });
    if (!touched) return snapshot;
    changed = true;
    return { ...snapshot, stickers };
  };

  const next = {
    ...history,
    past: history.past.map(patchSnapshot),
    present: patchSnapshot(history.present),
    future: history.future.map(patchSnapshot),
  };
  return changed ? next : history;
}

/**
 * Zmiana na stałe: cofanie i przywracanie ją pomijają. Tak działa usunięcie
 * tła — każde kosztuje sklep zapytanie do AI, więc klient nie może go cofnąć
 * i zamówić drugi raz. Grafika bez tła wchodzi do wszystkich kroków, także
 * tych sprzed usunięcia. Krok, który przez to niczego już nie zmienia (np.
 * wcześniejsze kadrowanie tej samej naklejki), znika z historii.
 */
export function changePermanently(
  history: SheetHistory,
  patch: StickerPatch,
): SheetHistory {
  const patched = patchHistory(history, patch);
  if (patched === history) return history;
  const { past, present, future } = patched;
  return {
    past: past.filter((s, i) => !isSameSheet(s, past[i + 1] ?? present)),
    present,
    future: future.filter((s, i) => !isSameSheet(s, future[i - 1] ?? present)),
    gesture: null,
  };
}

function withExistingSelection(snapshot: SheetSnapshot): SheetSnapshot {
  const { stickers, selectedStickerId } = snapshot;
  if (!selectedStickerId || stickers.some((s) => s.id === selectedStickerId)) {
    return snapshot;
  }
  return { ...snapshot, selectedStickerId: null };
}

export function undoSheet(history: SheetHistory): SheetHistory {
  const { past, present, future } = history;
  const previous = past[past.length - 1];
  if (!previous) return history;
  return {
    past: past.slice(0, -1),
    present: withExistingSelection(previous),
    future: [present, ...future],
    gesture: null,
  };
}

export function redoSheet(history: SheetHistory): SheetHistory {
  const { past, present, future } = history;
  const [next, ...rest] = future;
  if (!next) return history;
  return {
    past: [...past, present],
    present: withExistingSelection(next),
    future: rest,
    gesture: null,
  };
}
