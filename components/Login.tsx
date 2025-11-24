
import React, { useState } from 'react';
import { Building, Lock, User, CheckCircle, ShieldCheck } from 'lucide-react';
import { UserProfile } from '../types';

interface LoginProps {
  onLogin: (profile: UserProfile) => void;
  registeredUsers?: UserProfile[];
}

export const Login: React.FC<LoginProps> = ({ onLogin, registeredUsers = [] }) => {
  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Hardcoded Credentials as requested
  const SUPER_ADMIN_USER = "GabinasSuperAdmin";
  const SUPER_ADMIN_PASS = "superadmin@gabinas321";
  
  const ADMIN_USER = "GabinasAdmin";
  const ADMIN_PASS = "admin@gabinas321";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      // 1. Check Super Admin
      if (username === SUPER_ADMIN_USER && password === SUPER_ADMIN_PASS) {
         const profile: UserProfile = {
            name: "Super Administrator",
            username: SUPER_ADMIN_USER,
            email: "superadmin@gabinas.com",
            phone: "",
            role: 'SUPER_ADMIN',
            isVerified: true,
            notificationSettings: {
              rentDueAlerts: true,
              outstandingPaymentAlerts: true,
              daysThreshold: 30,
              emailNotifications: true,
              inAppNotifications: true
            },
            accessScope: { type: 'GLOBAL' }
         };
         onLogin(profile);
         return;
      }

      // 2. Check Admin
      if (username === ADMIN_USER && password === ADMIN_PASS) {
         const profile: UserProfile = {
            name: "Administrator",
            username: ADMIN_USER,
            email: "admin@gabinas.com",
            phone: "",
            role: 'ADMIN',
            isVerified: true,
            notificationSettings: {
              rentDueAlerts: true,
              outstandingPaymentAlerts: true,
              daysThreshold: 30,
              emailNotifications: true,
              inAppNotifications: true
            },
            accessScope: { type: 'GLOBAL' }
         };
         onLogin(profile);
         return;
      }
      
      // 3. Check against Registered Restricted Users (Created by Super Admin)
      const foundUser = registeredUsers.find(u => 
        (u.username === username || u.email === username) && 
        (u.password === password) 
      );

      if (foundUser) {
         onLogin(foundUser);
      } else {
        setError('Invalid credentials. Please check your username and password.');
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 animate-in fade-in duration-500">
        <div className="bg-brand-900 p-10 text-center relative overflow-hidden">
           <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-xl">
                 <Building size={32} className="text-brand-500" />
              </div>
              <h1 className="text-2xl font-display font-bold text-white tracking-wide">GABINAS PROPERTIES</h1>
              <p className="text-brand-500 font-bold text-[10px] tracking-[0.3em] uppercase mt-1 opacity-90">Management Portal</p>
           </div>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ShieldCheck className="text-brand-500" size={20} />
            <h2 className="text-xl font-bold text-slate-800">Secure Login</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 flex items-center justify-center text-center">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase ml-1">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20 mt-4"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : 'Access Dashboard'}
            </button>
          </form>
          
          <p className="text-center text-xs text-slate-400 mt-6">
            Protected Area. Authorized Personnel Only.
          </p>
        </div>
      </div>
    </div>
  );
};
