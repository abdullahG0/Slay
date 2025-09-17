"use client";
import { useState } from "react";
import Reset from "@/app/auth/Reset";

type View = "login" | "signup" | "forget" | "otp" | "reset";
const initialForm = {
  email: "", password: "",
  firstName: "", lastName: "",
  otp: ["","","","","",""] as [string,string,string,string,string,string],
  newPassword: "", confirmPassword: "",
};

export default function ResetPage() {
  const [formData, setFormData] = useState(initialForm);
  const setCurrentView = (_: View) => {};
  return (
    <div className="min-h-dvh grid place-items-center bg-gray-50 p-4">
      <Reset setCurrentView={setCurrentView} formData={formData} setFormData={setFormData} />
    </div>
  );
}
