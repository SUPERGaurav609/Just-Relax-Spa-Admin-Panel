import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { authService } from "../services/api";
import Swal from "sweetalert2";
import { MdLockOutline, MdPersonOutline, MdSpa, MdVisibility, MdVisibilityOff } from "react-icons/md";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  // Form Validation
  const validateForm = () => {
    const newErrors = {};
    const cleanUsername = username.trim();

    if (!cleanUsername) {
      newErrors.username = "Username is required";
    } else if (cleanUsername.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      Swal.fire({
        icon: "warning",
        title: "Validation Error",
        text: "Please correct the highlighted errors before submitting.",
        confirmButtonColor: "#a67c32",
      });
      return;
    }

    try {
      setLoading(true);
      const res = await authService.login(username.trim(), password);
      if (res.success) {
        Swal.fire({
          icon: "success",
          title: "Access Granted",
          text: `Welcome, ${res.user.name || res.user.username}!`,
          timer: 1500,
          showConfirmButton: false,
        });
        navigate(from, { replace: true });
      } else {
        Swal.fire({
          icon: "error",
          title: "Access Denied",
          text: res.error || "Invalid username or password.",
          confirmButtonColor: "#a67c32",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Connection Failed",
        text:
          err.response?.data?.error ||
          "Could not reach backend API server. Please ensure SPA_BACKEND is running on port 5000.",
        confirmButtonColor: "#a67c32",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background aesthetic glow circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#a67c32]/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#a67c32]/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

      <div className="w-full max-w-md bg-[#F7F1E7] border border-[#e8dfd1] rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10 space-y-7 animate-in fade-in zoom-in-95 duration-300">
        <div className="text-center space-y-3">
          <div className="inline-block p-3 bg-white rounded-2xl border border-[#e8dfd1] shadow-sm">
            <img src="/logo.png" alt="Just Relax Spa" className="h-12 mx-auto object-contain" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-2xl text-[#221910] uppercase tracking-wider">
              JUST RELAX SPA
            </h1>
            <p className="text-xs font-semibold tracking-widest text-[#a67c32] uppercase">
              Executive Portal • Doha
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4" noValidate>
          {/* Username Field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#554d42] block">
              Admin Username <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-[#a67c32]">
                <MdPersonOutline size={20} />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errors.username) setErrors({ ...errors, username: null });
                }}
                placeholder="Enter username"
                className={`w-full pl-11 pr-4 py-3 bg-white border rounded-xl text-sm focus:outline-none transition-all text-[#221910] ${
                  errors.username
                    ? "border-rose-400 focus:ring-2 focus:ring-rose-200"
                    : "border-[#e8dfd1] focus:border-[#a67c32] focus:ring-2 focus:ring-[#a67c32]/20"
                }`}
              />
            </div>
            {errors.username && (
              <p className="text-[11px] text-rose-500 font-medium pl-1">{errors.username}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#554d42] block">
              Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-[#a67c32]">
                <MdLockOutline size={20} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: null });
                }}
                placeholder="••••••••"
                className={`w-full pl-11 pr-11 py-3 bg-white border rounded-xl text-sm focus:outline-none transition-all text-[#221910] ${
                  errors.password
                    ? "border-rose-400 focus:ring-2 focus:ring-rose-200"
                    : "border-[#e8dfd1] focus:border-[#a67c32] focus:ring-2 focus:ring-[#a67c32]/20"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 text-[#7c7267] hover:text-[#a67c32] focus:outline-none"
                tabIndex={-1}
              >
                {showPassword ? <MdVisibilityOff size={18} /> : <MdVisibility size={18} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[11px] text-rose-500 font-medium pl-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-[#a67c32] to-[#d4b370] hover:from-[#856024] hover:to-[#a67c32] text-white font-semibold text-sm rounded-xl shadow-lg shadow-[#a67c32]/25 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <MdSpa size={18} />
                <span>Sign In to Dashboard</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-[#e8dfd1]/60">
          <p className="text-[11px] text-[#7c7267]">
            Default credentials: <span className="font-semibold text-[#221910]">admin</span> /{" "}
            <span className="font-semibold text-[#221910]">manager123</span>
          </p>
        </div>
      </div>
    </div>
  );
}
