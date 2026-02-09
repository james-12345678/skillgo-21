import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { Toaster } from "@/components/ui/toaster";
import { apiFetch } from "@/lib/api";
import AnansiLogo from "@/components/AnansiLogo";
import FollowUpHubConnector from '@/components/FollowUpHubConnector';
import UserReflectionHubConnector from '@/components/UserReflectionHubConnector';
import { LogOut, UserCircle, FolderKanban } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/train-your-twin-app" },
    { name: "Education+Experience", path: "/train-your-twin-app/resume" },
  ];

  return (
    <div className="min-h-screen bg-white font-poppins text-slate-900">
      <FollowUpHubConnector />
      <UserReflectionHubConnector />
      
      {/* Minimal Header */}
      <header className="border-b-2 border-slate-100 sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-logo-teal/20 to-transparent" />
        <div className="max-w-4xl mx-auto px-4 h-24 flex items-center justify-between relative">
          <AnansiLogo size="lg" />

          <nav className="hidden md:flex items-center gap-40">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-semibold transition-colors ${
                  location.pathname === link.path
                    ? "text-logo-teal"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-12">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-10 h-10 rounded-full bg-logo-teal flex items-center justify-center font-bold text-sm text-white hover:bg-logo-teal/90 transition-colors shadow-sm ring-2 ring-white">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32 mt-2">
                <DropdownMenuItem
                  onClick={() => { logout(); navigate("/"); }}
                  className="text-red-600 cursor-pointer py-2"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {children}
      </main>

      <Toaster />
    </div>
  );
};

export default DashboardLayout;
