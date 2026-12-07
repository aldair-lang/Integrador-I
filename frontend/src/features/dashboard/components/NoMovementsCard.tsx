import { Shield } from "lucide-react";

export default function NoMovementsCard() {
  return (
    <div className="mt-4 flex items-start gap-3 rounded-[17px] bg-[#eaf3fb] px-4 py-5">
      <Shield
        size={20}
        strokeWidth={1.7}
        className="mt-[1px] shrink-0 text-[#3974a8]"
      />

      <div>
        <strong className="block text-[11px] font-bold text-[#17211d]">
          Sin operaciones empresariales registradas
        </strong>

        <p className="mt-1 text-[9px] leading-[1.45] text-[#69746f]">
          Aún no se han registrado entradas, salidas o ajustes de
          inventario.
        </p>
      </div>
    </div>
  );
}