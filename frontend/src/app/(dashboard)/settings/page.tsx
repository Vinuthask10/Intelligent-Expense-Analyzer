"use client";

import { useState } from "react";
import { User, Bell, Shield, Wallet, ChevronRight } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function SettingsPage() {
  const { userName, userEmail } = useAppContext();
  const [isSmartNotificationsEnabled, setIsSmartNotificationsEnabled] = useState(true);
  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(false);

  const handleToggle = (setting: string) => {
    if (setting === "Smart Notifications") {
      setIsSmartNotificationsEnabled(!isSmartNotificationsEnabled);
    } else if (setting === "2FA") {
      setIsTwoFactorEnabled(!isTwoFactorEnabled);
    }
    // alert(`Setting Updated: ${setting}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold text-white">Settings</h2>

      <div className="space-y-4">
        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest px-4">Profile Settings</h3>
        <div className="bg-panel border border-white/5 rounded-2xl overflow-hidden glass">
          <div className="p-4 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-all border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-medium">Profile Information</p>
                <p className="text-gray-500 text-xs mt-0.5">{userName} • {userEmail}</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-medium">Bank Connections</p>
                <p className="text-gray-500 text-xs mt-0.5">Manage your linked accounts and sync frequency.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest px-4">Notifications & Security</h3>
        <div className="bg-panel border border-white/5 rounded-2xl overflow-hidden glass">
          <div className="p-4 flex items-center justify-between hover:bg-white/5 transition-all border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center text-warning">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-medium">Smart Notifications</p>
                <p className="text-gray-500 text-xs mt-0.5">Get alerts for unusual spending or low balance.</p>
              </div>
            </div>
            <button 
              onClick={() => handleToggle("Smart Notifications")} 
              className={`w-12 h-6 rounded-full relative transition-colors duration-200 ${isSmartNotificationsEnabled ? "bg-primary" : "bg-white/10"}`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-200 ${isSmartNotificationsEnabled ? "right-1 bg-black" : "left-1 bg-gray-600"}`}></div>
            </button>
          </div>

          <div className="p-4 flex items-center justify-between hover:bg-white/5 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center text-success">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-medium">Two-Factor Authentication</p>
                <p className="text-gray-500 text-xs mt-0.5">Secure your financial data with 2FA.</p>
              </div>
            </div>
            <button 
              onClick={() => handleToggle("2FA")} 
              className={`w-12 h-6 rounded-full relative transition-colors duration-200 ${isTwoFactorEnabled ? "bg-primary" : "bg-white/10"}`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-200 ${isTwoFactorEnabled ? "right-1 bg-black" : "left-1 bg-gray-600"}`}></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
