export function Controls(props: {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}) {
  const base =
    "px-6 py-3 rounded-2xl font-semibold transition-all duration-200 " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 " +
    "hover:scale-[1.03] active:scale-[0.98]";

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {!props.isRunning ? (
        <button
          type="button"
          onClick={props.onStart}
          className={[
            base,
            "text-black bg-gradient-to-r from-fuchsia-300 via-indigo-300 to-cyan-200",
            "shadow-[0_18px_60px_-28px_rgba(0,0,0,0.9)] hover:shadow-[0_22px_70px_-30px_rgba(0,0,0,0.95)]",
          ].join(" ")}
        >
          Start
        </button>
      ) : (
        <button
          type="button"
          onClick={props.onPause}
          className={[
            base,
            "text-white bg-white/10 border border-white/20 backdrop-blur-xl",
            "hover:bg-white/15",
          ].join(" ")}
        >
          Pause
        </button>
      )}

      <button
        type="button"
        onClick={props.onReset}
        
        className={[
          base,
          "text-white bg-white/10 border border-white/20 backdrop-blur-xl",
          "hover:bg-white/15",
        ].join(" ")}
        
      >
        Reset
      </button>
    </div>
  );
}



