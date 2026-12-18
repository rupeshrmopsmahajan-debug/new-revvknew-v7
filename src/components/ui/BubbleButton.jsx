export default function BubbleButton({
  children = "Animated Buttons",
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`relative z-1 inline-block cursor-pointer overflow-hidden rounded-xl   px-4 py-2 text-[18px] font-bold text-primary-foreground transition-transform duration-200 ease-in-out active:scale-[0.96] ${className}`}
    >
      <div
        className="pointer-events-none absolute z-0 h-[150px] w-[150px] rounded-full blur-[10px] top-[-20%] left-[-10%] bg-[#ff007f] animate-move-up-right"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute z-0 h-[150px] w-[150px] rounded-full blur-[10px] top-0 left-[10%] bg-[#ff6a00] animate-move-down-left [animation-delay:1s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute z-0 h-[150px] w-[150px] rounded-full blur-[10px] top-[20%] left-[50%] bg-[#ffcc00] animate-move-right [animation-delay:2s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute z-0 h-[150px] w-[150px] rounded-full blur-[10px] top-[-20%] left-[70%] bg-[#00fff0] animate-move-up-left [animation-delay:3s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute z-0 h-[150px] w-[150px] rounded-full blur-[10px] top-[30%] left-[-10%] bg-[#9d00ff] animate-move-down-right [animation-delay:4s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute z-0 h-[150px] w-[150px] rounded-full blur-[10px] top-[-10%] left-[30%] bg-[#ff007f] animate-move-left [animation-delay:0.5s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute z-0 h-[150px] w-[150px] rounded-full blur-[10px] top-[40%] left-[60%] bg-[#ff6a00] animate-move-up [animation-delay:1.5s]"
        aria-hidden="true"
      />
      <span className="relative z-15 flex items-center gap-2">{children}</span>
    </button>
  );
}