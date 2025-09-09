import React from "react";
import LoginForm from "./LoginForm";
import InfoSection from "../Register/InfoSection";

function Login() {
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  );
}

export default Login;
