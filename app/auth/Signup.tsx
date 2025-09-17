"use client";
import React, { Dispatch, SetStateAction, useState } from "react";
import FormBtn from "../ui/FormBtn";
import Input from "../ui/Input";
import FormHeading from "../Headings/FormHeading";
import GoogleBtn from "../ui/GoogleBtn";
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

type SignupProps = {
  setCurrentView: (view: "login" | "signup" | "forget" | "otp" | "reset") => void;
  formData: FormData;
  setFormData: Dispatch<SetStateAction<FormData>>;
};

const Signup: React.FC<SignupProps> = ({ setCurrentView, formData, setFormData }) => {
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg(null);
    setOkMsg(null);
    setLoading(true);
    try {
      await postJSON("/api/auth/register", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      });

      setOkMsg("Account created! Please log in.");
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
      setErrMsg(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex m-auto items-center justify-center bg-white md:w-150 md:h-130 py-8 rounded-2xl">
      <div className="w-[400px] px-5 md:px-0">
        <FormHeading text="Create account" text2="Enter your credentials to create your account" />

        <form onSubmit={submitHandler} className="flex flex-col gap-2">
          <div className="flex gap-1.5 max-w-[400px]">
            <div className="flex flex-col gap-1">
              <span className="text-xs">First name</span>
              <input
                className="w-full rounded-lg bg-[#f5f5f5] px-3 py-2 border border-gray-200"
                type="text"
                placeholder="Your first name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs">Last name</span>
              <input
                className="w-full rounded-lg bg-[#f5f5f5] px-3 py-2 border border-gray-200"
                type="text"
                placeholder="Your last name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                required
              />
            </div>
          </div>

          <Input formData={formData} setFormData={setFormData} />

          {errMsg && <p className="text-xs text-red-600">{errMsg}</p>}
          {okMsg && <p className="text-xs text-green-600">{okMsg}</p>}

          <button type="submit" className="rounded-lg bg-blue-600 text-white py-2 disabled:opacity-60" disabled={loading}>
            {loading ? "Creating..." : "Sign up"}
          </button>

          <div className="flex items-center gap-2">
            <hr className="flex-grow border-gray-400" />
            <p className="text-gray-600">or</p>
            <hr className="flex-grow border-gray-400" />
          </div>

          <GoogleBtn />

          <span className="text-center text-sm">
            Already have an account?{" "}
            <span onClick={() => setCurrentView("login")} className="font-semibold text-[#1279ff] cursor-pointer">
              Log In
            </span>
          </span>
        </form>
      </div>
    </div>
  );
};

export default Signup;
