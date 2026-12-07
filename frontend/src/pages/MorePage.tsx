import {
  ChevronRight,
  Download,
  LogOut,
  Settings,
  Shield,
  Users,
  Wifi,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../features/auth/context/AuthContext";

export default function MorePage() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const userName = user?.name ?? "Carlos Mendoza";
    const roleName = user?.roleName ?? "Administrador";

    const initials = userName
        .split(" ")
        .slice(0, 2)
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase();

    function handleLogout() {
        logout();

        navigate("/login", {
        replace: true,
        });
    }

    return (
    <main className="mx-auto w-full max-w-[900px] px-5 pb-28 pt-7 lg:px-8 lg:pb-10">
        {/* Estado de conexión */}
        <div className="pointer-events-none fixed left-1/2 top-3 z-50 -translate-x-1/2">
            <div className="flex items-center gap-2 rounded-full border border-[#b9d9cb] bg-[#e7f3ed]/95 px-3 py-2 shadow-[0_4px_14px_rgba(23,107,77,0.12)] backdrop-blur">
            <Wifi size={14} className="text-[#176b4d]" />

            <span className="whitespace-nowrap text-[10px] font-bold text-[#176b4d]">
                En línea · Actualizado 05:38 a. m.
            </span>
            </div>
        </div>

        {/* Título */}
        <header className="mb-5 pt-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#77817d]">
            Cuenta y configuración
            </p>

            <h1 className="mt-1 text-[26px] font-extrabold leading-tight tracking-[-0.035em]">
            Administración
            </h1>
        </header>

        {/* Perfil */}
        <section className="flex items-center gap-4 rounded-[20px] bg-[#14211b] px-4 py-5 text-white">
            <div className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-[14px] bg-[#e7f3ed] text-[15px] font-extrabold text-[#176b4d]">
            {initials}
            </div>

            <div className="min-w-0 flex-1">
            <h2 className="truncate text-[15px] font-medium">
                {userName}
            </h2>

            <p className="mt-1 text-[11px] text-white/55">
                {roleName}
            </p>

            <span className="mt-2 inline-flex rounded-full bg-[#e7f3ed] px-2 py-1 text-[9px] font-bold text-[#176b4d]">
                Activo
            </span>
            </div>
        </section>

        {/* Gestión del sistema */}
        <section className="mt-7">
            <p className="mb-3 px-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#77817d]">
            Gestión del sistema
            </p>

            <div className="overflow-hidden rounded-[17px] border border-[#e1e7e3] bg-white">
            {/* Usuarios */}
            <button
                type="button"
                onClick={() => navigate("/app/usuarios")}
                className="flex w-full items-center gap-3 border-b border-[#e7ebe8] px-3 py-4 text-left transition hover:bg-[#fafbfa]"
            >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#eaf2fb] text-[#3974a8]">
                <Users size={19} strokeWidth={1.8} />
                </span>

                <span className="min-w-0 flex-1">
                <strong className="block text-[13px] font-bold">
                    Usuarios
                </strong>

                <small className="mt-1 block text-[10px] text-[#7d8682]">
                    8 usuarios registrados
                </small>
                </span>

                <ChevronRight
                size={18}
                strokeWidth={1.8}
                className="text-[#17211d]"
                />
            </button>

            {/* Roles */}
            <button
                type="button"
                onClick={() => navigate("/app/roles")}
                className="flex w-full items-center gap-3 border-b border-[#e7ebe8] px-3 py-4 text-left transition hover:bg-[#fafbfa]"
            >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#f1ebf8] text-[#785ca2]">
                <Shield size={19} strokeWidth={1.8} />
                </span>

                <span className="min-w-0 flex-1">
                <strong className="block text-[13px] font-bold">
                    Roles y permisos
                </strong>

                <small className="mt-1 block text-[10px] text-[#7d8682]">
                    4 roles configurados
                </small>
                </span>

                <ChevronRight
                size={18}
                strokeWidth={1.8}
                className="text-[#17211d]"
                />
            </button>

            {/* Configuración */}
            <button
                type="button"
                className="flex w-full items-center gap-3 px-3 py-4 text-left transition hover:bg-[#fafbfa]"
            >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#eef1f0] text-[#78817d]">
                <Settings size={19} strokeWidth={1.8} />
                </span>

                <span className="min-w-0 flex-1">
                <strong className="block text-[13px] font-bold">
                    Configuración
                </strong>

                <small className="mt-1 block text-[10px] text-[#7d8682]">
                    Stock mínimo y preferencias
                </small>
                </span>

                <ChevronRight
                size={18}
                strokeWidth={1.8}
                className="text-[#17211d]"
                />
            </button>
            </div>
        </section>

        {/* Aplicación */}
        <section className="mt-7">
            <p className="mb-3 px-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#77817d]">
            Aplicación
            </p>

            <div className="overflow-hidden rounded-[17px] border border-[#e1e7e3] bg-white">
            {/* Instalar */}
            <button
                type="button"
                className="flex w-full items-center gap-3 border-b border-[#e7ebe8] px-3 py-4 text-left"
            >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#e7f3ed] text-[#176b4d]">
                <Download size={19} strokeWidth={1.8} />
                </span>

                <span className="min-w-0 flex-1">
                <strong className="block text-[13px] font-bold">
                    Instalar aplicación
                </strong>

                <small className="mt-1 block text-[10px] text-[#7d8682]">
                    Acceso rápido desde tu dispositivo
                </small>
                </span>

                <span className="rounded-full bg-[#e7f3ed] px-2 py-1 text-[8px] font-semibold text-[#176b4d]">
                PWA
                </span>
            </button>

            {/* Conexión */}
            <div className="flex w-full items-center gap-3 px-3 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#eaf2fb] text-[#3974a8]">
                <Wifi size={19} strokeWidth={1.8} />
                </span>

                <span className="min-w-0 flex-1">
                <strong className="block text-[13px] font-bold">
                    Estado de conexión
                </strong>

                <small className="mt-1 block text-[10px] text-[#7d8682]">
                    Datos locales actualizados a las 05:38 a. m.
                </small>
                </span>

                <span className="rounded-full bg-[#e7f3ed] px-2 py-1 text-[8px] font-bold text-[#176b4d]">
                En línea
                </span>
            </div>
            </div>
        </section>

        {/* Cerrar sesión */}
        <button
            type="button"
            onClick={handleLogout}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] border border-[#e1e7e3] bg-white text-[13px] font-bold text-[#c54548] transition hover:bg-[#fffafa]"
        >
            <LogOut size={18} strokeWidth={1.8} />
            Cerrar sesión
        </button>

        <p className="mt-5 text-center text-[9px] text-[#a1aaa6]">
            Ricardos Inventario · Versión 1.0.0
        </p>
    </main>
    );
}