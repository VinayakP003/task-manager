import React from "react";
import RegisterForm from "./RegisterForm";
import InfoSection from "./InfoSection";
import { RegisterFormProvider } from "../../../contexts/RegisterFormContext";

function Register() {
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="w-full max-w-md">
        <RegisterFormProvider>
          <RegisterForm />
        </RegisterFormProvider>
      </div>
    </div>
  );
}

export default Register;
