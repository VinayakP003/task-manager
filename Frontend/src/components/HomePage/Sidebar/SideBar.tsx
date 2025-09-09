import React from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FiSidebar } from "react-icons/fi";
import { CiBellOn } from "react-icons/ci";
import { useState, useEffect } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { getCurrentUser, logout } from "../../../services/api";
import { useNavigate } from "react-router-dom";
function SideBar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState({ name: "User", email: "user@example.com" });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await getCurrentUser();
        setCurrentUser({
          name: user.name || user.email.split('@')[0],
          email: user.email
        });
      } catch (error) {
        console.log("Using default user data");
      }
    };
    fetchUser();
  }, []);

  function sidebarHanlder() {
    console.log("in sidebar")
    setIsSidebarOpen(!isSidebarOpen);
  }

  function toggleDropdown() {
    setIsDropDownOpen(!isDropDownOpen);
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  // Generate avatar based on user email
  const generateAvatar = (email: string) => {
    const firstLetter = email.charAt(0).toUpperCase();
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 
      'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500'
    ];
    const colorIndex = email.charCodeAt(0) % colors.length;
    return { letter: firstLetter, color: colors[colorIndex] };
  };

  const avatar = generateAvatar(currentUser.email);
  return (
    <div
      className={`h-screen w-80 p-4 transition-transform duration-500 ${isSidebarOpen ? "-translate-x-0 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900" : "-translate-x-64 bg-gradient-to-br from-gray-900 to-gray-800"} `}
    >
      <header className="flex items-center justify-between text-lg mb-8">
        <div className="relative">
          <button 
            onClick={toggleDropdown}
            className="flex items-center justify-center gap-3 p-3 rounded-2xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300 w-full"
          >
            <div className="relative">
              <div className={`h-12 w-12 rounded-full border-2 border-teal-400 shadow-lg ${avatar.color} flex items-center justify-center text-white font-bold text-lg`}>
                {avatar.letter}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
            </div>
            <div className="flex flex-col">
              <h3 className="text-white font-semibold">{currentUser.name}</h3>
              <span className="text-teal-300 text-sm">Online</span>
            </div>
            <RiArrowDropDownLine className={`h-8 w-8 text-white/70 transition-transform duration-300 ${isDropDownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {/* Dropdown Menu */}
          {isDropDownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl z-50">
              <div className="p-2">
                <button 
                  onClick={() => navigate('/profile-settings')}
                  className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all duration-300 flex items-center gap-3"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
                  </svg>
                  Profile Settings
                </button>
                <button 
                  onClick={() => navigate('/preferences')}
                  className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all duration-300 flex items-center gap-3"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"></path>
                  </svg>
                  Preferences
                </button>
                <button 
                  onClick={() => navigate('/help-support')}
                  className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all duration-300 flex items-center gap-3"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path>
                  </svg>
                  Help & Support
                </button>
                <div className="border-t border-white/20 my-2"></div>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-red-300 hover:bg-red-500/20 rounded-xl transition-all duration-300 flex items-center gap-3"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd"></path>
                  </svg>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="icons flex justify-center gap-3">
          <button className="p-2 rounded-xl hover:bg-white/10 transition-all duration-300">
            <CiBellOn className="h-6 w-6 text-white/80 hover:text-teal-300" />
          </button>
          <button onClick={sidebarHanlder} className="p-2 rounded-xl hover:bg-white/10 transition-all duration-300">
            <FiSidebar className="h-6 w-6 text-white/80 hover:text-teal-300" />
          </button>
        </div>
      </header>
      <main className="w-full px-2 py-6">
        <nav className="flex flex-col gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 border border-white/20">
            <button className="flex items-center gap-3 text-white hover:text-teal-300 transition-colors duration-300 w-full">
              <div className="p-2 bg-teal-500 rounded-xl">
                <FaPlusCircle className="text-white" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-semibold">Add Task</span>
                <span className="text-sm text-white/60">Create new task</span>
              </div>
            </button>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 border border-white/20">
            <button className="flex items-center gap-3 text-white hover:text-teal-300 transition-colors duration-300 w-full">
              <div className="p-2 bg-purple-500 rounded-xl">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2v1a1 1 0 102 0V3h4v1a1 1 0 102 0V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z" clipRule="evenodd"></path>
                </svg>
              </div>
              <div className="flex flex-col items-start">
                <span className="font-semibold">Notes</span>
                <span className="text-sm text-white/60">Quick notes</span>
              </div>
            </button>
          </div>
        </nav>
      </main>
    </div>
  );
}

export default SideBar;
