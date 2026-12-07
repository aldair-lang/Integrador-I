import { Shirt } from "lucide-react";

export default function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-12 w-12 place-items-center rounded-[0.9rem] bg-[#176b4d] text-white">
        <Shirt size={26} />
      </div>

      <div>
        <strong className="block text-sm font-extrabold tracking-[0.12em] text-[#17211d]">
          RICARDOS
        </strong>

        <span className="text-xs text-[#69746f]">
          Inventario
        </span>
      </div>
    </div>
  );
}