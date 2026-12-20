export default function BubbleButton({
  children = 'Animated Buttons',
  onClick,
  type = 'button',
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`relative z-1 inline-block cursor-pointer overflow-hidden rounded-xl px-4 py-2 text-[18px] font-bold text-primary-foreground transition-transform duration-200 ease-in-out active:scale-[0.96] ${className}`}
    >
      <div
        className="pointer-events-none absolute top-[-20%] left-[-10%] z-0 h-[150px] w-[150px] animate-move-up-right rounded-full bg-[#ff007f] blur-[10px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-[10%] z-0 h-[150px] w-[150px] animate-move-down-left rounded-full bg-[#ff6a00] blur-[10px] [animation-delay:1s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[20%] left-[50%] z-0 h-[150px] w-[150px] animate-move-right rounded-full bg-[#ffcc00] blur-[10px] [animation-delay:2s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[-20%] left-[70%] z-0 h-[150px] w-[150px] animate-move-up-left rounded-full bg-[#00fff0] blur-[10px] [animation-delay:3s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[30%] left-[-10%] z-0 h-[150px] w-[150px] animate-move-down-right rounded-full bg-[#9d00ff] blur-[10px] [animation-delay:4s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[-10%] left-[30%] z-0 h-[150px] w-[150px] animate-move-left rounded-full bg-[#ff007f] blur-[10px] [animation-delay:0.5s]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[40%] left-[60%] z-0 h-[150px] w-[150px] animate-move-up rounded-full bg-[#ff6a00] blur-[10px] [animation-delay:1.5s]"
        aria-hidden="true"
      />
      <span className="relative z-15 flex items-center gap-2">{children}</span>
    </button>
  );
}
