"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  changePermanently,
  changeSheet,
  endGesture,
  patchHistory,
  redoSheet,
  startHistory,
  undoSheet,
  type SheetSnapshot,
  type StickerPatch,
} from "@/lib/creator/sheetHistory";
import type { PlacedSticker } from "@/types/creator";

/**
 * Przerwa, po której kolejne ruchy tym samym suwakiem liczą się jako nowy krok.
 * Dotyczy klawiatury i telefonów, na których przeglądarka przejmuje dotyk —
 * przy myszce krok trwa od wciśnięcia do puszczenia przycisku.
 */
const GESTURE_PAUSE_MS = 600;

/** Arkusz kreatora razem z historią zmian. */
export function useSheetHistory() {
  const [history, setHistory] = useState(() => startHistory());

  const gestureRef = useRef<{ kind: string; token: string; at: number } | null>(null);
  const gestureCountRef = useRef(0);
  const pointerHeldRef = useRef(false);

  /** Ten sam znacznik, dopóki trwa jeden gest. */
  const gestureToken = useCallback((kind: string) => {
    const now = performance.now();
    const current = gestureRef.current;
    const continues =
      current?.kind === kind &&
      (pointerHeldRef.current || now - current.at < GESTURE_PAUSE_MS);
    const token = continues ? current.token : `${kind}#${++gestureCountRef.current}`;
    gestureRef.current = { kind, token, at: now };
    return token;
  }, []);

  useEffect(() => {
    const finishGesture = () => {
      if (!gestureRef.current) return;
      gestureRef.current = null;
      setHistory(endGesture);
    };
    const handlePointerDown = () => {
      pointerHeldRef.current = true;
      finishGesture();
    };
    const handlePointerUp = () => {
      pointerHeldRef.current = false;
      finishGesture();
    };
    // Dotyk przejęty przez przeglądarkę nie kończy gestu — suwak może jechać dalej.
    const handlePointerCancel = () => {
      pointerHeldRef.current = false;
    };

    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("pointerup", handlePointerUp, true);
    window.addEventListener("pointercancel", handlePointerCancel, true);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("pointerup", handlePointerUp, true);
      window.removeEventListener("pointercancel", handlePointerCancel, true);
    };
  }, []);

  /**
   * Zmiana naklejek. `gesture` podajemy przy zmianach płynących strumieniem
   * (suwak, przeciąganie), żeby cały ruch cofał się jednym kliknięciem.
   */
  const setStickers = useCallback(
    (update: React.SetStateAction<PlacedSticker[]>, gesture?: string) => {
      const token = gesture ? gestureToken(gesture) : null;
      if (!gesture) gestureRef.current = null;
      setHistory((h) =>
        changeSheet(
          h,
          { stickers: typeof update === "function" ? update(h.present.stickers) : update },
          token,
        ),
      );
    },
    [gestureToken],
  );

  /** Podmiana całego arkusza jednym krokiem (gotowy zestaw, czyszczenie). */
  const replaceSheet = useCallback(
    (sheet: Pick<SheetSnapshot, "stickers" | "readySheet">) => {
      gestureRef.current = null;
      setHistory((h) => changeSheet(h, { ...sheet, selectedStickerId: null }));
    },
    [],
  );

  /** Arkusz otwarty z koszyka albo z linku to punkt wyjścia — nie ma czego cofać. */
  const startSheet = useCallback(
    (sheet: Pick<SheetSnapshot, "stickers" | "readySheet">) => {
      gestureRef.current = null;
      setHistory(startHistory(sheet));
    },
    [],
  );

  /** Poprawki policzone w tle, które nie są krokiem klienta — patrz `patchHistory`. */
  const patchStickers = useCallback(
    (patch: StickerPatch) => setHistory((h) => patchHistory(h, patch)),
    [],
  );

  /** Zmiana klienta, której nie da się cofnąć (usunięcie tła) — patrz `changePermanently`. */
  const changeStickersPermanently = useCallback((patch: StickerPatch) => {
    gestureRef.current = null;
    setHistory((h) => changePermanently(h, patch));
  }, []);

  const setSelectedStickerId = useCallback(
    (selectedStickerId: string | null) =>
      setHistory((h) =>
        h.present.selectedStickerId === selectedStickerId
          ? h
          : { ...h, present: { ...h.present, selectedStickerId } },
      ),
    [],
  );

  // W trakcie przeciągania nie cofamy: kolejny ruch myszki i tak położyłby
  // naklejkę z powrotem pod kursorem.
  const step = useCallback((move: typeof undoSheet) => {
    if (pointerHeldRef.current && gestureRef.current) return;
    gestureRef.current = null;
    setHistory(move);
  }, []);
  const undo = useCallback(() => step(undoSheet), [step]);
  const redo = useCallback(() => step(redoSheet), [step]);

  return {
    ...history.present,
    setStickers,
    setSelectedStickerId,
    replaceSheet,
    startSheet,
    patchStickers,
    changeStickersPermanently,
    undo,
    redo,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  };
}

/** Pola tekstowe mają własne cofanie. Suwak też jest `input`, ale go nie ma. */
function hasOwnUndo(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable || target instanceof HTMLTextAreaElement) return true;
  return target instanceof HTMLInputElement && target.type !== "range";
}

/** Skróty: Ctrl/⌘+Z cofa, Ctrl/⌘+Shift+Z albo Ctrl+Y przywraca. */
export function useUndoShortcuts({
  enabled,
  onUndo,
  onRedo,
}: {
  enabled: boolean;
  onUndo: () => void;
  onRedo: () => void;
}) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || hasOwnUndo(e.target)) return;
      const key = e.key.toLowerCase();
      const isRedo = (key === "z" && e.shiftKey) || (key === "y" && e.ctrlKey && !e.shiftKey);
      if (!isRedo && key !== "z") return;
      e.preventDefault();
      if (isRedo) onRedo();
      else onUndo();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled, onUndo, onRedo]);
}
