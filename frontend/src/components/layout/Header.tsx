import { Bell } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({
  title,
  subtitle,
}: HeaderProps) {
  return (
    <header className="mb-6 flex items-center justify-between">
      <div>
        {subtitle && (
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.08em] text-[#69746f]">
            {subtitle}
          </p>
        )}

        <h1 className="text-[1.65rem] font-extrabold tracking-tight text-[#17211d]">
          {title}
        </h1>
      </div>

      <button
        type="button"
        aria-label="Notificaciones"
        className="relative grid h-11 w-11 place-items-center rounded-full border border-[#e4e9e6] bg-white"
      >
        <Bell size={20} />

        <span className="absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-[#b54447] px-1 text-[10px] font-bold text-white">
          2
        </span>
      </button>
    </header>
  );
}