import {
  ArrowRight,
  Boxes,
  Plus,
  Search,
  TriangleAlert,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import Header from "../components/layout/Header";

import { movementService } from "../services/movementService";
import { productService } from "../services/productService";

import LatestMovementCard from "../features/dashboard/components/LatestMovementCard";
import NoMovementsCard from "../features/dashboard/components/NoMovementsCard";

import type {
  InventoryMovement,
  Product,
} from "../types/inventory";

export default function DashboardPage() {
  const navigate = useNavigate();

  const [products, setProducts] = useState<
    Product[]
  >([]);

  const [movements, setMovements] = useState<
    InventoryMovement[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [
          productData,
          movementData,
        ] = await Promise.all([
          productService.getAll(),
          movementService.getAll(),
        ]);

        setProducts(productData);
        setMovements(movementData);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const activeProducts = products.filter(
    (product) =>
      product.state === "ACTIVO",
  );

  const totalStock =
    activeProducts.reduce(
      (total, product) =>
        total + product.stock,
      0,
    );

  const totalVariants =
    activeProducts.reduce(
      (total, product) =>
        total + product.variantCount,
      0,
    );

  const lowStock =
    activeProducts.filter(
      (product) =>
        product.status === "Stock bajo",
    ).length;

  const outOfStock =
    activeProducts.filter(
      (product) =>
        product.status === "Agotado",
    ).length;

  const today =
    new Intl.DateTimeFormat("es-PE", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(new Date());

  const registeredMovements = [...movements]
  .filter(
    (movement) =>
      movement.state === "REGISTRADO",
  )
  .sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime(),
  );

  const latestMovement =
    registeredMovements[0];

  return (
    <main className="mx-auto w-full max-w-[900px] px-5 pb-28 pt-7 lg:px-8 lg:pb-10">
      <Header
        title="Buenos días, Carlos"
        subtitle={
          today.charAt(0).toUpperCase() +
          today.slice(1)
        }
      />

      {loading ? (
        <div className="rounded-2xl bg-white p-6 text-sm text-[#69746f]">
          Cargando inventario...
        </div>
      ) : (
        <>
          <section className="relative overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#0f5139] to-[#176b4d] p-6 text-white shadow-lg">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-white/80">
              Inventario actualizado
            </p>

            <h2 className="mt-4 text-3xl font-extrabold">
              {totalStock} unidades
            </h2>

            <p className="mt-1 text-sm text-white/70">
              Stock total en{" "}
              {totalVariants} variantes activas
            </p>

            <div className="absolute right-6 top-1/2 grid h-16 w-16 -translate-y-1/2 place-items-center rounded-2xl bg-white/10">
              <Boxes size={34} />
            </div>
          </section>

          <section className="mt-4 grid grid-cols-2 gap-3">
            <button
              onClick={() =>
                navigate(
                  "/app/inventario",
                )
              }
              className="flex items-center gap-3 rounded-2xl border border-[#e4e9e6] bg-white p-4 text-left shadow-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff1da] text-[#b96a15]">
                <TriangleAlert size={20} />
              </span>

              <span>
                <strong className="block text-xl">
                  {lowStock}
                </strong>

                <small className="text-[#69746f]">
                  Stock bajo
                </small>
              </span>
            </button>

            <button
              onClick={() =>
                navigate(
                  "/app/inventario",
                )
              }
              className="flex items-center gap-3 rounded-2xl border border-[#e4e9e6] bg-white p-4 text-left shadow-sm"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fae9e9] text-[#b54447]">
                <Boxes size={20} />
              </span>

              <span>
                <strong className="block text-xl">
                  {outOfStock}
                </strong>

                <small className="text-[#69746f]">
                  Agotados
                </small>
              </span>
            </button>
          </section>

          <section className="mt-8">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#69746f]">
              Atajos
            </p>

            <h2 className="mt-1 text-lg font-bold">
              Acciones rápidas
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() =>
                  navigate(
                    "/app/movimientos",
                  )
                }
                className="row-span-2 flex min-h-[180px] flex-col rounded-2xl bg-[#17211d] p-5 text-left text-white"
              >
                <Plus size={22} />

                <strong className="mt-auto">
                  Nueva operación
                </strong>

                <small className="mt-1 text-white/60">
                  Entrada o salida
                </small>
              </button>

              <button
                onClick={() =>
                  navigate(
                    "/app/inventario",
                  )
                }
                className="flex min-h-[85px] flex-col rounded-2xl border border-[#e4e9e6] bg-white p-4 text-left"
              >
                <Search
                  size={20}
                  className="text-[#176b4d]"
                />

                <strong className="mt-auto text-sm">
                  Consultar stock
                </strong>
              </button>

              <button
                onClick={() =>
                  navigate("/app/variantes")
                }
                className="flex min-h-[85px] flex-col rounded-2xl border border-[#e4e9e6] bg-white p-4 text-left"
              >
                <Boxes
                  size={20}
                  className="text-[#176b4d]"
                />

                <strong className="mt-auto text-sm">
                  Ver variantes
                </strong>
              </button>
            </div>
          </section>

          <section className="mt-8">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#77817d]">
                  Actividad
                </p>

                <h2 className="mt-1 text-[18px] font-medium tracking-[-0.03em]">
                  Últimos movimientos
                </h2>
              </div>

              <button
                className="flex items-center gap-1 text-sm font-bold text-[#176b4d]"
                onClick={() => navigate("/app/movimientos")}>
                Ver todos
                <ArrowRight size={16} />
              </button>
            </div>

            {latestMovement ? (
              <LatestMovementCard
                movement={latestMovement}
              />
            ) : (
              <NoMovementsCard />
            )}
          </section>
        </>
      )}
    </main>
  );
}