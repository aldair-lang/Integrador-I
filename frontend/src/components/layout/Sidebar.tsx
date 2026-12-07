import {
  Boxes,
  House,
  LayoutGrid,
  Repeat2,
  Settings,
  Shield,
  Users,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const links = [
  {
    to: "/app",
    label: "Inicio",
    icon: House,
    end: true,
  },
  {
    to: "/app/inventario",
    label: "Inventario",
    icon: Boxes,
  },
  {
    to: "/app/movimientos",
    label: "Movimientos",
    icon: Repeat2,
  },
  {
    to: "/app/catalogo",
    label: "Catálogo",
    icon: LayoutGrid,
  },
  {
    to: "/app/usuarios",
    label: "Usuarios",
    icon: Users,
  },
  {
    to: "/app/roles",
    label: "Roles",
    icon: Shield,
  },
  {
    to: "/app/mas",
    label: "Configuración",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden min-h-dvh w-[250px] shrink-0 border-r border-[#e4e9e6] bg-white lg:flex lg:flex-col">
      <div className="flex h-[82px] items-center gap-3 border-b border-[#e4e9e6] px-6">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#176b4d] font-bold text-white">
          R
        </div>

        <div>
          <strong className="block font-bold tracking-[0.12em]">
            RICARDOS
          </strong>

          <span className="text-xs text-[#69746f]">
            Inventario
          </span>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-4">
        {links.map(
          ({
            to,
            label,
            icon: Icon,
            end,
          }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({
                isActive,
                }: {
                    isActive: boolean;
                }) =>
                    [
                        "flex h-12 items-center gap-3 rounded-xl px-4 text-sm font-semibold transition",
                        isActive
                        ? "bg-[#e7f3ed] text-[#176b4d]"
                        : "text-[#69746f] hover:bg-[#f5f7f5]",
                    ].join(" ")
                }
            >
              <Icon size={19} />
              {label}
            </NavLink>
          ),
        )}
      </nav>
    </aside>
  );
}