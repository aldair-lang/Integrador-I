import {
  ArrowRightLeft,
  Boxes,
  Grid2X2,
  House,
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
    icon: ArrowRightLeft,
  },
  {
    to: "/app/catalogo",
    label: "Catálogo",
    icon: Grid2X2,
  },
  {
    to: "/app/mas",
    label: "Más",
    icon: Users,
  },
];

export default function BottomNavigation() {
  return (
    <nav
      className="
        fixed bottom-0 left-1/2 z-40
        grid h-[76px] w-full max-w-[430px]
        -translate-x-1/2 grid-cols-5
        border-t border-[#e1e7e3]
        bg-white
        lg:hidden
      "
    >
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
                "flex flex-col items-center justify-center gap-[5px] text-[9px] transition",
                isActive
                  ? "font-bold text-[#176b4d]"
                  : "font-medium text-[#69746f]",
              ].join(" ")
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={20}
                  strokeWidth={
                    isActive ? 2.2 : 1.7
                  }
                />

                <span>{label}</span>
              </>
            )}
          </NavLink>
        ),
      )}
    </nav>
  );
}