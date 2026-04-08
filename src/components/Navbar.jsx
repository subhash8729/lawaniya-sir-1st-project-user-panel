import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  X,
  LogOut
} from "lucide-react";
import { useEffect, useState } from "react";
import React from 'react';
import { Link } from "react-router-dom";
import { useActiveWindowStore } from "../Stores/useWindows";

function UserNavbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
const { activeWindow, setActiveWindow } = useActiveWindowStore();
  const user = {
    name: "Prof. Lawnpmania Kant",
    email: "sarah.johnson@university.edu",
    role: "Professor",
    department: "Computer Science",
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D"
  };

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', active: false, onClickFn : ()=>{setActiveWindow("Dashboard")} },
    { name: 'Workspace', href: '/', active: true, onClickFn : ()=>{setActiveWindow("Workspace"); console.log("name is ",name);} },
    { name: 'Reports', href: '/report', active: false , onClickFn : ()=>{setActiveWindow("Reports")} },
    { name: 'Analytics', href: '/analytics', active: false , onClickFn : ()=>{setActiveWindow("Analytics")} }
  ];
  const getRoleColor = (role) => {
    const colors = {
      'Professor': 'bg-purple-100 text-purple-800',
      'Teacher': 'bg-blue-100 text-blue-800',
      'Assistant': 'bg-green-100 text-green-800',
      'Admin': 'bg-red-100 text-red-800',
      'Student': 'bg-yellow-100 text-yellow-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 relative z-50">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="ml-3 text-xl font-bold text-gray-900 hidden sm:block">E - Portal</span>
            </div>

            <div className="hidden md:ml-8 md:flex md:space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={item.onClickFn}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md ${activeWindow == item.name
                      ? 'text-purple-600 bg-purple-50'
                      : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm w-64"
                />
              </div>
            </div>

            <div className="relative">
              <button 
              onClick={()=>{setIsNotificationOpen(!isNotificationOpen); setIsProfileOpen(false)}}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors duration-200 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              {
                isNotificationOpen && (
                  <div className="absolute mt-5 right-4 bg-white shadow-lg rounded-2xl p-4 flex items-center gap-3 border">
                    <Bell className="w-5 h-5 text-blue-500" />
                    <span className="text-sm text-gray-800">You have a new notification</span>
                    <X className="w-4 h-4 text-gray-500 cursor-pointer ml-auto" />
                  </div>
                )
              }
            </div>

            <prof-div className="relative">
              <button
                onClick={() => {setIsProfileOpen(!isProfileOpen); setIsNotificationOpen(false)}}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover border-2 border-gray-200"
                />

                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(user.role)}`}>
                    {user.role}
                  </span>
                </div>

                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-500 ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border outline border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <div className="flex items-center mt-1 space-x-2">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(user.role)}`}>
                            {user.role}
                          </span>
                          <span className="text-xs text-gray-500">{user.department}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">View Profile</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                      <Settings className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">Settings</span>
                    </a>
                    <div className="border-t border-gray-100 mt-2 pt-2">
                      <button className="flex items-center space-x-3 p-2 rounded-lg hover:bg-red-50 transition-colors duration-200 w-full">
                        <LogOut className="w-4 h-4 text-red-400" />
                        <span className="text-sm text-red-600">Sign Out</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </prof-div>
          </div>
        </div>
      </div>

      {isProfileOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsProfileOpen(false)}
        >h</div>
      )}
    </nav>
  );
}

export default UserNavbar;