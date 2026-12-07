import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";

import {
  useState,
  type FormEvent,
} from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function LoginForm() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] =
    useState(
      "carlos.mendoza@ricardos.pe",
    );

  const [password, setPassword] =
    useState("123456");

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError(
        "Ingresa tu correo.",
      );
      return;
    }

    if (!password.trim()) {
      setError(
        "Ingresa tu contraseña.",
      );
      return;
    }

    try {
      setLoading(true);

      await login({
        email: email.trim(),
        password,
      });

      navigate("/app", {
        replace: true,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "No se pudo iniciar sesión.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-7"
    >
      <label className="block">
        <span className="mb-2 block text-sm font-bold text-[#17211d]">
          Correo corporativo
        </span>

        <div className="flex h-[52px] items-center rounded-xl border border-[#dfe5e1] bg-white px-4 focus-within:border-[#176b4d] focus-within:ring-2 focus-within:ring-[#e7f3ed]">
          <Mail
            size={18}
            className="shrink-0 text-[#69746f]"
          />

          <input
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(
                event.target.value,
              )
            }
            autoComplete="email"
            placeholder="correo@ricardos.pe"
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-[#17211d] outline-none"
          />
        </div>
      </label>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-bold text-[#17211d]">
          Contraseña
        </span>

        <div className="flex h-[52px] items-center rounded-xl border border-[#dfe5e1] bg-white px-4 focus-within:border-[#176b4d] focus-within:ring-2 focus-within:ring-[#e7f3ed]">
          <LockKeyhole
            size={18}
            className="shrink-0 text-[#69746f]"
          />

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            value={password}
            onChange={(event) =>
              setPassword(
                event.target.value,
              )
            }
            autoComplete="current-password"
            placeholder="Tu contraseña"
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-[#17211d] outline-none"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                (current) =>
                  !current,
              )
            }
            aria-label={
              showPassword
                ? "Ocultar contraseña"
                : "Mostrar contraseña"
            }
            className="grid h-9 w-9 place-items-center rounded-lg bg-transparent text-[#69746f]"
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>
      </label>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() =>
            navigate(
              "/recuperar-cuenta",
            )
          }
          className="bg-transparent text-xs font-bold text-[#176b4d]"
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>

      {error && (
        <div className="mt-4 rounded-xl bg-[#fae9e9] px-4 py-3 text-sm text-[#b54447]">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 flex h-[52px] w-full items-center justify-center rounded-xl bg-[#176b4d] font-bold text-white transition hover:bg-[#0f5139] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading
          ? "Ingresando..."
          : "Iniciar sesión"}
      </button>

      <div className="mt-5 rounded-xl bg-[#f5f7f5] px-4 py-3">
        <p className="text-center text-[11px] leading-relaxed text-[#69746f]">
          Acceso exclusivo para personal
          autorizado de Confecciones
          Ricardo's.
        </p>
      </div>
    </form>
  );
}