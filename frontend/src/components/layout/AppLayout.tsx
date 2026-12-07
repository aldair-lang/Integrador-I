import { Outlet } from "react-router-dom";

import BottomNavigation from "./BottomNavigation";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div className="min-h-dvh bg-[#edf0ee] text-[#17211d]">
      <div className="mx-auto flex min-h-dvh w-full max-w-[1440px]">
        <Sidebar />

        <div className="min-w-0 flex-1 bg-[#f7f9f7]">
          <Outlet />
        </div>

        <BottomNavigation />
      </div>
    </div>
  );

}