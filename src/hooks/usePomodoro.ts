import { useEffect, useMemo, useRef, useState } from "react";

export type Mode = "focus" | "break" | "longBreak";

type Durations = Record<Mode, number>; // seconds

const DEFAULTS: Durations = {
  focus: 25 * 60,
  break: 5 * 60,
  longBreak: 15 * 60,
};

export function usePomodoro() {
  const [mode, setMode] = useState<Mode>("focus");
  const [isRunning, setIsRunning] = useState(false);
  const [completed, setCompleted] = useState(0);

  const [durations] = useState<Durations>(DEFAULTS);

  const [secondsLeft, setSecondsLeft] = useState(durations[mode]);
  const endAtRef = useRef<number | null>(null);

  // Mode değişince süreyi sıfırla (koşmuyorsa)
  useEffect(() => {
    if (!isRunning) setSecondsLeft(durations[mode]);
  }, [mode, durations, isRunning]);

  // Tick mantığı: setInterval + "endAt" ile drift yok
  useEffect(() => {
    if (!isRunning) return;

    if (endAtRef.current == null) {
      endAtRef.current = Date.now() + secondsLeft * 1000;
    }

    const id = window.setInterval(() => {
      const endAt = endAtRef.current!;
      const diff = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      setSecondsLeft(diff);

      if (diff === 0) {
        window.clearInterval(id);
        endAtRef.current = null;
        setIsRunning(false);

        // Otomatik geçiş
        if (mode === "focus") {
          const nextCompleted = completed + 1;
          setCompleted(nextCompleted);

          const nextMode: Mode = nextCompleted % 4 === 0 ? "longBreak" : "break";
          setMode(nextMode);
          setSecondsLeft(durations[nextMode]);
        } else {
          setMode("focus");
          setSecondsLeft(durations.focus);
        }
      }
    }, 250);

    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, mode, completed, durations]);

  const label = useMemo(() => {
    if (mode === "focus") return "Focus";
    if (mode === "break") return "Break";
    return "Long Break";
  }, [mode]);

  function start() {
    if (secondsLeft <= 0) return;
    setIsRunning(true);
  }

  function pause() {
    // endAt'i sıfırla ki tekrar start'ta yeniden hesaplasın
    endAtRef.current = null;
    setIsRunning(false);
  }

  function reset() {
    endAtRef.current = null;
    setIsRunning(false);
    setSecondsLeft(durations[mode]);
  }

  function switchMode(next: Mode) {
    endAtRef.current = null;
    setIsRunning(false);
    setMode(next);
    setSecondsLeft(durations[next]);
  }

  return {
    mode,
    label,
    isRunning,
    secondsLeft,
    completed,
    start,
    pause,
    reset,
    switchMode,
  };
}
