import {
  ArrowDownToLine,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";

import type { InventoryMovement } from "../../../types/inventory";

interface Props {
  movement: InventoryMovement;
}

export default function LatestMovementCard({
  movement,
}: Props) {
  const config = {
    Entrada: {
      icon: ArrowDownToLine,
      iconClass:
        "bg-[#e7f3ed] text-[#176b4d]",
      quantityClass:
        "text-[#176b4d]",
      sign: "+",
    },

    Salida: {
      icon: ArrowUpRight,
      iconClass:
        "bg-[#fae9e9] text-[#b54447]",
      quantityClass:
        "text-[#b54447]",
      sign: "−",
    },

    Ajuste: {
      icon: SlidersHorizontal,
      iconClass:
        "bg-[#e9f1fa] text-[#3974a8]",
      quantityClass:
        "text-[#3974a8]",
      sign: "",
    },
  } as const;

  const movementConfig =
    config[movement.type];

  const Icon = movementConfig.icon;

  const date = new Date(
    movement.date,
  );

  const dateLabel =
    date.toLocaleDateString(
      "es-PE",
      {
        day: "2-digit",
        month: "short",
      },
    );

  const timeLabel =
    date.toLocaleTimeString(
      "es-PE",
      {
        hour: "2-digit",
        minute: "2-digit",
      },
    );

  return (
    <article className="mt-4 flex items-center gap-3 rounded-[17px] border border-[#e1e7e3] bg-white px-4 py-4 shadow-[0_5px_16px_rgba(24,42,34,0.04)]">
      <span
        className={`grid h-[40px] w-[40px] shrink-0 place-items-center rounded-[12px] ${movementConfig.iconClass}`}
      >
        <Icon
          size={18}
          strokeWidth={1.8}
        />
      </span>

      <div className="min-w-0 flex-1">
        <strong className="block text-[12px] font-bold">
          {movement.type}
        </strong>

        <div className="mt-[2px] truncate text-[11px] text-[#17211d]">
          {movement.number} ·{" "}
          {movement.productName}
        </div>

        <p className="mt-[3px] truncate text-[9px] text-[#7b8580]">
          {dateLabel}, {timeLabel} ·{" "}
          {movement.reasonName} ·{" "}
          {movement.responsibleName}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <strong
          className={`block text-[13px] font-extrabold ${movementConfig.quantityClass}`}
        >
          {movementConfig.sign}
          {movement.quantity}
        </strong>

        <small className="mt-[2px] block text-[8px] text-[#89918d]">
          1 lín.
        </small>
      </div>
    </article>
  );
}