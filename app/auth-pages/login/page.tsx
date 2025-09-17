"use client";
import { useState } from "react";
import Login from "@/app/auth/Login";

type View = "login" | "signup" | "forget" | "otp" | "reset";
const initialForm = {
  email: "", password: "",
  firstName: "", lastName: "",
  otp: ["","","","","",""] as [string,string,string,string,string,string],
  newPassword: "", confirmPassword: "",
};

export default function LoginPage() {
  const [formData, setFormData] = useState(initialForm);
  const setCurrentView = (_: View) => {}; // optional; your component supports it
  return (
    <div className="min-h-dvh grid place-items-center bg-gray-50 p-4">
      <Login setCurrentView={setCurrentView} formData={formData} setFormData={setFormData} />
    </div>
  );
}
