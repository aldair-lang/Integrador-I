import {
  ShieldCheck,
  Wifi,
} from "lucide-react";

import Brand from "../components/Brand";

import LoginForm from "../features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-[430px] px-4 pb-[105px] pt-7">
      <div className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-[430px] flex-col justify-center">
        <Brand />

        <section className="mt-7 rounded-[1.5rem] border border-[#e4e9e6] bg-white p-6 shadow-[0_14px_42px_rgba(24,42,34,0.10)] sm:p-7">
          <div className="grid h-13 w-13 place-items-center rounded-2xl bg-[#e7f3ed] text-[#176b4d]">
            <ShieldCheck size={25} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#69746f]">
            Acceso al sistema
          </p>

          <h1 className="mt-2 text-[1.8rem] font-extrabold leading-tight tracking-[-0.04em]">
            Gestiona tu inventario
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-[#69746f]">
            Ingresa tus credenciales para
            consultar y administrar productos,
            stock y movimientos.
          </p>

          <LoginForm />
        </section>

        <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-[#69746f]">
          <Wifi size={15} />

          <span>
            Las operaciones de stock requieren
            conexión al servidor.
          </span>
        </div>
      </div>
    </main>
  );
}