import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import "tailwindcss";

export function Layout() {
  return (
    <div className="min-h-screen bg-[#fbf7f1]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
