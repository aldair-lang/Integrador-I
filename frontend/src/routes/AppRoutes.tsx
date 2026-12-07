import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import ProtectedRoute from "../features/auth/components/ProtectedRoute";

import CatalogPage from "../pages/CatalogPage";
import DashboardPage from "../pages/DashboardPage";
import InventoryPage from "../pages/InventoryPage";
import LoginPage from "../pages/LoginPage";
import MorePage from "../pages/MorePage";
import MovementsPage from "../pages/MovementsPage";
import RecoverAccountPage from "../pages/RecoverAccountPage";
import RolesPage from "../pages/RolesPage";
import UsersPage from "../pages/UsersPage";
import VariantsPage from "../pages/VariantsPage";

export default function AppRoutes() {
    return (
        <Routes>
        {/* Rutas públicas */}

        <Route
            path="/login"
            element={<LoginPage />}
        />

        <Route
            path="/recuperar-cuenta"
            element={
            <RecoverAccountPage />
            }
        />

        {/* Rutas protegidas */}

        <Route
            element={<ProtectedRoute />}
        >
            <Route
            path="/app"
            element={<AppLayout />}
            >
            <Route
                index
                element={<DashboardPage />}
            />

            <Route
                path="inventario"
                element={<InventoryPage />}
            />

            <Route
                path="variantes"
                element={<VariantsPage />}
            />

            <Route
                path="movimientos"
                element={<MovementsPage />}
            />

            <Route
                path="catalogo"
                element={<CatalogPage />}
            />

            <Route
                path="usuarios"
                element={<UsersPage />}
            />

            <Route
                path="roles"
                element={<RolesPage />}
            />

            <Route
                path="mas"
                element={<MorePage />}
            />
            </Route>
        </Route>

        <Route
            path="/"
            element={
            <Navigate
                to="/login"
                replace
            />
            }
        />

        <Route
            path="*"
            element={
            <Navigate
                to="/login"
                replace
            />
            }
        />
        </Routes>
    );
}