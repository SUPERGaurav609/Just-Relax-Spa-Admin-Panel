import React, { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
} from "@chakra-ui/react";
import { authService } from "../services/api";
import Swal from "sweetalert2";
import { MdLockOutline, MdVpnKey, MdVisibility, MdVisibilityOff } from "react-icons/md";

export default function ChangePasswordModal({ isOpen, onClose }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const resetForm = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setErrors({});
    onClose();
  };

  const validate = () => {
    const errs = {};
    if (!currentPassword) {
      errs.current = "Current password is required";
    }
    if (!newPassword) {
      errs.newPass = "New password is required";
    } else if (newPassword.length < 6) {
      errs.newPass = "New password must be at least 6 characters";
    }
    if (newPassword !== confirmPassword) {
      errs.confirm = "New passwords do not match";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await authService.changePassword(currentPassword, newPassword);
      if (res.success) {
        Swal.fire({
          icon: "success",
          title: "Password Updated",
          text: "Your admin password has been changed successfully!",
          confirmButtonColor: "#a67c32",
        });
        resetForm();
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Change Failed",
        text: err.response?.data?.error || "Could not update password. Please check your current password.",
        confirmButtonColor: "#a67c32",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={resetForm} isCentered size="md">
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(4px)" />
      <ModalContent bg="#F7F1E7" borderRadius="3xl" border="1px" borderColor="#e8dfd1" overflow="hidden">
        <ModalHeader bg="#FCFBF8" borderBottom="1px" borderColor="#e8dfd1" py={5}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#a67c32]/15 text-[#a67c32] flex items-center justify-center">
              <MdVpnKey size={20} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#a67c32] uppercase tracking-widest block">
                Security Settings
              </span>
              <h3 className="font-serif font-bold text-lg text-[#221910]">
                Change Admin Password
              </h3>
            </div>
          </div>
        </ModalHeader>
        <ModalCloseButton top={5} right={5} />

        <form onSubmit={handleSubmit} noValidate>
          <ModalBody py={6} className="space-y-4 bg-[#FCFBF8]">
            {/* Current Password */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#554d42] block">
                Current Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-[#a67c32]">
                  <MdLockOutline size={18} />
                </span>
                <input
                  type={showCurrent ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => {
                    setCurrentPassword(e.target.value);
                    if (errors.current) setErrors({ ...errors, current: null });
                  }}
                  placeholder="Enter current password"
                  className={`w-full pl-10 pr-10 py-2.5 bg-white border rounded-xl text-xs focus:outline-none transition-all ${
                    errors.current
                      ? "border-rose-400 focus:ring-2 focus:ring-rose-200"
                      : "border-[#e8dfd1] focus:border-[#a67c32]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 text-[#7c7267] hover:text-[#a67c32]"
                >
                  {showCurrent ? <MdVisibilityOff size={16} /> : <MdVisibility size={16} />}
                </button>
              </div>
              {errors.current && (
                <p className="text-[10px] text-rose-500 font-medium pl-1">{errors.current}</p>
              )}
            </div>

            {/* New Password */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#554d42] block">
                New Password (min 6 characters) <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-[#a67c32]">
                  <MdVpnKey size={18} />
                </span>
                <input
                  type={showNew ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (errors.newPass) setErrors({ ...errors, newPass: null });
                  }}
                  placeholder="Enter new password"
                  className={`w-full pl-10 pr-10 py-2.5 bg-white border rounded-xl text-xs focus:outline-none transition-all ${
                    errors.newPass
                      ? "border-rose-400 focus:ring-2 focus:ring-rose-200"
                      : "border-[#e8dfd1] focus:border-[#a67c32]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 text-[#7c7267] hover:text-[#a67c32]"
                >
                  {showNew ? <MdVisibilityOff size={16} /> : <MdVisibility size={16} />}
                </button>
              </div>
              {errors.newPass && (
                <p className="text-[10px] text-rose-500 font-medium pl-1">{errors.newPass}</p>
              )}
            </div>

            {/* Confirm New Password */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#554d42] block">
                Confirm New Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-[#a67c32]">
                  <MdVpnKey size={18} />
                </span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirm) setErrors({ ...errors, confirm: null });
                  }}
                  placeholder="Re-type new password"
                  className={`w-full pl-10 pr-4 py-2.5 bg-white border rounded-xl text-xs focus:outline-none transition-all ${
                    errors.confirm
                      ? "border-rose-400 focus:ring-2 focus:ring-rose-200"
                      : "border-[#e8dfd1] focus:border-[#a67c32]"
                  }`}
                />
              </div>
              {errors.confirm && (
                <p className="text-[10px] text-rose-500 font-medium pl-1">{errors.confirm}</p>
              )}
            </div>
          </ModalBody>

          <ModalFooter bg="#F7F1E7" borderTop="1px" borderColor="#e8dfd1" py={4} gap={2}>
            <Button onClick={resetForm} size="sm" variant="ghost">
              Cancel
            </Button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-gradient-to-r from-[#a67c32] to-[#d4b370] hover:from-[#856024] hover:to-[#a67c32] text-white font-semibold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span>Update Password</span>
              )}
            </button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
