"use client";
import React, { Dispatch, SetStateAction, useState } from "react";
import FormHeading from "../Headings/FormHeading";
import FormBtn from "../ui/FormBtn";
import assets from "@/app/assets";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { postJSON } from "@/lib/api";

interface FormData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  otp: [string, string, string, string, string, string];
  newPassword: string;
  confirmPassword: string;
}

type ResetProps = {
  setCurrentView: (view: "login" | "signup" | "forget" | "otp" | "reset") => void;
  formData: FormData;
  setFormData: Dispatch<SetStateAction<FormData>>;
};

const Reset: React.FC<ResetProps> = ({ setCurrentView, formData, setFormData }) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg(null);
    setOkMsg(null);

    if (formData.newPassword !== formData.confirmPassword) {
      setErrMsg("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      await postJSON("/api/auth/reset-password", {
        email: formData.email,
        otp: formData.otp.join(""), // if your API expects a token instead, send { token: "...", newPassword }
        newPassword: formData.newPassword,
      });

      setOkMsg("Password reset successful. Please log in.");

      setFormData({
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        otp: ["", "", "", "", "", ""],
        newPassword: "",
        confirmPassword: "",
      });

      setCurrentView("login");
    } catch (err: any) {
      setErrMsg(err.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex m-auto items-center justify-center bg-white md:w-110 md:h-110 rounded-2xl mt-8 relative">
      <div
        onClick={() => setCurrentView("otp")}
        className="absolute top-4 left-8 flex gap-1 items-center cursor-pointer mt-2 px-1.5 py-0.5 border border-gray-200 rounded mb-4 text-gray-600 hover:text-black"
      >
        <ChevronLeft size={16} />
        <span className="text-xs">Cancel</span>
      </div>

      <div className="w-[400px] px-8 py-8">
        <div className="flex items-center justify-center text-center mt-6">
          <FormHeading
            text="Reset your password 🔑"
            text2="Use at least 6 characters with numbers, letters, and a special symbol"
          />
        </div>

        <form onSubmit={submitHandler} className="flex flex-col gap-3">
          <div className="relative">
            <span className="text-xs mb-1.5">New Password</span>
            <input
              placeholder="Enter new password"
              className="w-full rounded-lg bg-[#f5f5f5] px-3 py-2 outline-[#005EA0] border border-gray-200"
              type={showPassword ? "text" : "password"}
              value={formData.newPassword}
              onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
              required
            />
            <Image
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-8 text-sm text-black"
              src={assets.inputEye}
              width={25}
              height={25}
              alt="input eye"
            />
          </div>

          <div className="relative">
            <span className="text-xs mb-1.5">Confirm Password</span>
            <input
              placeholder="Confirm password"
              className="w-full rounded-lg bg-[#f5f5f5] px-3 py-2 outline-[#005EA0] border border-gray-200"
              type={showPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />
            <Image
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-8 text-sm text-black"
              src={assets.inputEye}
              width={25}
              height={25}
              alt="input eye"
            />
          </div>

          {errMsg && <p className="text-xs text-red-600">{errMsg}</p>}
          {okMsg && <p className="text-xs text-green-600">{okMsg}</p>}

          <button
            type="submit"
            className="rounded-lg bg-blue-600 text-white py-2 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reset;
