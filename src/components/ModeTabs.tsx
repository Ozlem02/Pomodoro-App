import type { Mode } from "../hooks/usePomodoro";

const modes: { key: Mode; label: string }[] = [
  { key: "focus", label: "Focus" },
  { key: "break", label: "Break" },
  { key: "longBreak", label: "Long Break" },
];

export function ModeTabs(props: {
  mode: Mode;
  disabled?: boolean;
  onChange: (m: Mode) => void;
}) {
  return (
    <div className="inline-flex gap-2 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-2 shadow-[0_20px_60px_-35px_rgba(0,0,0,0.6)]">
      {modes.map((m) => {
        const active = props.mode === m.key;

        return (
          <button
            key={m.key}
            type="button"
            disabled={props.disabled}
            onClick={() => props.onChange(m.key)}
            className={[
              "px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
              props.disabled
                ? "opacity-60 cursor-not-allowed"
                : "hover:scale-[1.03] active:scale-[0.98]",
              active
                ? "text-black bg-gradient-to-r from-fuchsia-300 via-indigo-300 to-cyan-200 shadow-[0_14px_40px_-22px_rgba(0,0,0,0.9)]"
                : "text-white/90 bg-white/10 border border-white/15 hover:bg-white/15",
            ].join(" ")}
          >
            {m.label}
          </button>
        );
      })}
    </div>
  );
}


