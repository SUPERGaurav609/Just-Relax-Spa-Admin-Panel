import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  MdDashboard,
  MdCalendarMonth,
  MdInsertChart,
  MdLogout,
  MdMenu,
  MdClose,
  MdNotificationsNone,
  MdVerifiedUser,
  MdSpa,
  MdSupportAgent,
} from "react-icons/md";
import { authService } from "../services/api";
import Swal from "sweetalert2";

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = authService.getCurrentUser() || { name: "Spa Manager", role: "superadmin" };

  const handleLogout = () => {
    Swal.fire({
      title: "Sign Out?",
      text: "Are you sure you want to exit the management portal?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#a67c32",
      cancelButtonColor: "#7c7267",
      confirmButtonText: "Yes, Sign Out",
    }).then((result) => {
      if (result.isConfirmed) {
        authService.logout();
        navigate("/login");
      }
    });
  };

  const navLinks = [
    { to: "/", label: "Dashboard", icon: MdDashboard },
    { to: "/enquiries", label: "Client Inquiries", icon: MdCalendarMonth },
    { to: "/analytics", label: "Analytics & Trends", icon: MdInsertChart },
  ];

  return (
    <div className="min-h-screen bg-[#FCFBF8] flex flex-col md:flex-row text-[#221910]">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#F7F1E7] border-b border-[#e8dfd1] sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Just Relax Spa" className="h-8 object-contain" />
          <span className="font-serif font-bold text-base text-[#221910] tracking-wider">JUST RELAX SPA</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleLogout}
            className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 focus:outline-none"
            title="Sign Out"
          >
            <MdLogout size={20} />
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl bg-white border border-[#e8dfd1] text-[#a67c32] focus:outline-none"
          >
            {sidebarOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 h-screen w-72 bg-[#F7F1E7] border-r border-[#e8dfd1] flex flex-col justify-between z-50 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6 space-y-8 flex-1 overflow-y-auto">
          {/* Logo & Brand */}
          <div className="flex flex-col items-center text-center space-y-2 pb-6 border-b border-[#e8dfd1]">
            <div className="p-2 bg-white rounded-2xl shadow-sm border border-[#e8dfd1]">
              <img src="/logo.png" alt="Just Relax Spa" className="h-12 object-contain" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg text-[#221910] tracking-wider uppercase">
                Just Relax Spa
              </h1>
              <p className="text-[11px] font-semibold tracking-widest text-[#a67c32] uppercase">
                Executive Portal • Doha
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            <span className="text-[10px] font-bold tracking-widest text-[#7c7267] uppercase px-3 block mb-2">
              Management
            </span>
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#a67c32] to-[#d4b370] text-white shadow-md shadow-[#a67c32]/20 font-semibold"
                      : "text-[#554d42] hover:bg-white/80 hover:text-[#a67c32]"
                  }`}
                >
                  <Icon size={20} className={isActive ? "text-white" : "text-[#a67c32]"} />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Spa Branch Quick Status */}
          <div className="p-4 bg-white/70 rounded-2xl border border-[#e8dfd1] space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#a67c32]">
              <MdSpa size={16} />
              <span>Doha Branches</span>
            </div>
            <div className="space-y-1 text-xs text-[#554d42]">
              <div className="flex items-center justify-between">
                <span>Jouri Hotel</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <div className="flex items-center justify-between">
                <span>Retaj Salwa Resort</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
            </div>
          </div>
        </div>

        {/* User Card & Logout */}
        <div className="p-5 border-t border-[#e8dfd1] bg-[#f2e9dc]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#a67c32]/20 border border-[#a67c32]/30 flex items-center justify-center text-[#a67c32] font-bold text-sm">
                {user.name ? user.name.charAt(0) : "A"}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#221910] leading-tight truncate max-w-[120px]">
                  {user.name}
                </p>
                <p className="text-[11px] text-[#7c7267] capitalize flex items-center gap-1">
                  <MdVerifiedUser size={12} className="text-[#a67c32]" />
                  {user.role}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-2 rounded-xl bg-white hover:bg-rose-50 text-[#7c7267] hover:text-rose-600 border border-[#e8dfd1] transition-colors"
            >
              <MdLogout size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="hidden md:flex items-center justify-between px-8 py-5 bg-[#FCFBF8] border-b border-[#e8dfd1]">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-[#a67c32] uppercase">
              Qatar VIP Hospitality
            </span>
            <h2 className="text-xl font-bold font-serif text-[#221910]">
              {location.pathname === "/" && "Dashboard Overview"}
              {location.pathname === "/enquiries" && "Client Inquiries & Bookings"}
              {location.pathname === "/analytics" && "Performance & Inquiries Analytics"}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={import.meta.env.VITE_WEBSITE_URL || "/"}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#a67c32] bg-[#F7F1E7] border border-[#e8dfd1] rounded-xl hover:bg-[#a67c32] hover:text-white transition-all shadow-sm"
            >
              <MdSupportAgent size={16} />
              <span>Live Website</span>
            </a>
            <div className="w-10 h-10 rounded-xl bg-[#F7F1E7] border border-[#e8dfd1] flex items-center justify-center text-[#554d42]">
              <MdNotificationsNone size={20} />
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-600 hover:text-white border border-rose-200 rounded-xl transition-all shadow-sm"
              title="Sign Out"
            >
              <MdLogout size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* Main Routed Children */}
        <main className="p-4 sm:p-8 flex-1 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
