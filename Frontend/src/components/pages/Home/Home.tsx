import React from "react";
import SideBar from "../../HomePage/Sidebar/SideBar";
import DisplaySection from "../../HomePage/DisplaySection";
import { logout } from "../../../services/api";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate("/login");
  }
  return (
    <div className="flex gap-0 h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <SideBar />
      <div className="flex w-full justify-center relative">
        <DisplaySection />
        <button 
          className="absolute right-6 top-6 px-4 py-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold rounded-xl hover:from-teal-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1" 
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Home;
