import { ModeTabs } from "./ModeTabs";
import { Controls } from "./Controls";
import { usePomodoro } from "../hooks/usePomodoro";
import { formatMMSS } from "../lib/time";

export function Pomodoro() {
  const p = usePomodoro();

  return (

    <div className="w-screen h-screen text-white grid place-items-center p-6 overflow-hidden relative bg-gradient-to-br from-[#7C3AED] via-[#2563EB] to-[#06B6D4]">
      <div className="pointer-events-none absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-white/15 blur-3xl opacity-80" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[30rem] w-[30rem] rounded-full bg-black/20 blur-3xl opacity-80" />

      <div className="w-full max-w-xl text-center relative">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight drop-shadow-sm">
          Pomodoro
        </h1>

        <p className="mt-2 text-white/85 text-sm">
          Completed: <span className="font-semibold text-white">{p.completed}</span>
        </p>

        <div className="mt-6 flex justify-center">
          <ModeTabs mode={p.mode} disabled={p.isRunning} onChange={p.switchMode} />
        </div>

        <div className="mt-8 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-7 sm:p-8 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.6)]">
          <p className="text-white/80 text-sm">{p.label}</p>

          <div className="mt-2 text-6xl sm:text-7xl font-extrabold tabular-nums tracking-tight drop-shadow-sm">
            {formatMMSS(p.secondsLeft)}
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <Controls
              isRunning={p.isRunning}
              onStart={p.start}
              onPause={p.pause}
              onReset={p.reset}
            />

            <div className="text-xs text-white/75">
              {p.isRunning ? "Running…" : "Ready"}
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-white/80">
        
        </p>
      </div>
    </div>
  );
}

