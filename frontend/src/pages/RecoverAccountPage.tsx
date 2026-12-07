import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Wifi,
} from "lucide-react";

import {
  useState,
  type FormEvent,
} from "react";

import { useNavigate } from "react-router-dom";

import Brand from "../components/Brand";

export default function RecoverAccountPage() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState(
      "carlos.mendoza@ricardos.pe",
    );

  const [sent, setSent] =
    useState(false);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!email.trim()) return;

    /*
      Por ahora es una simulación.

      Más adelante:
      POST /api/auth/forgot-password
    */

    setSent(true);
  }

  return (
    <main className="min-h-dvh bg-[#f5f7f5] px-5 py-8 text-[#17211d]">
      <div className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-[430px] flex-col justify-center">
        <Brand />

        <section className="mt-7 rounded-[1.5rem] border border-[#e4e9e6] bg-white p-6 shadow-[0_14px_42px_rgba(24,42,34,0.10)] sm:p-7">
          <button
            type="button"
            onClick={() =>
              navigate("/login")
            }
            className="flex items-center gap-2 bg-transparent text-xs font-bold text-[#69746f]"
          >
            <ArrowLeft size={16} />
            Volver al acceso
          </button>

          <div className="mt-6 grid h-13 w-13 place-items-center rounded-2xl bg-[#e7f3ed] text-[#176b4d]">
            <ShieldCheck size={25} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#69746f]">
            Recuperar cuenta
          </p>

          <h1 className="mt-2 text-[1.8rem] font-extrabold leading-tight tracking-[-0.04em]">
            Te ayudaremos a volver a ingresar
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-[#69746f]">
            Escribe el correo corporativo
            verificado asociado a tu cuenta.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6"
          >
            <label>
              <span className="mb-2 block text-sm font-bold">
                Correo corporativo
              </span>

              <input
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(
                    event.target.value,
                  )
                }
                className="h-[52px] w-full rounded-xl border border-[#dfe5e1] px-4 text-sm outline-none focus:border-[#176b4d] focus:ring-2 focus:ring-[#e7f3ed]"
              />
            </label>

            <div className="mt-4 flex gap-3 rounded-xl bg-[#f5f7f5] px-4 py-3 text-[#69746f]">
              <ShieldCheck
                size={18}
                className="shrink-0 text-[#176b4d]"
              />

              <p className="text-[11px] leading-relaxed">
                Por seguridad, no indicaremos si
                el correo está registrado.
              </p>
            </div>

            {sent && (
              <div className="mt-4 rounded-xl bg-[#e7f3ed] px-4 py-3 text-sm text-[#176b4d]">
                Si la cuenta existe, recibirás
                instrucciones de recuperación.
              </div>
            )}

            <button
              type="submit"
              className="mt-5 flex h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#176b4d] font-bold text-white"
            >
              Enviar instrucciones
              <ArrowRight size={18} />
            </button>
          </form>

          <button
            type="button"
            className="mt-4 w-full bg-transparent text-xs font-bold text-[#176b4d]"
          >
            Ya no tengo acceso a este correo
          </button>
        </section>

        <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-[#69746f]">
          <Wifi size={15} />

          <span>
            La recuperación requiere conexión
            a Internet.
          </span>
        </div>
      </div>
    </main>
  );
}