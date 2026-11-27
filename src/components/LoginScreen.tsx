import React, { useState } from 'react';
import { Eye, EyeOff, KeyRound, ShieldCheck, Trophy, Users } from 'lucide-react';
import { SchoolSettings, UserAccount } from '../types';

interface LoginScreenProps {
  settings: SchoolSettings;
  users: UserAccount[];
  onLogin: (user: UserAccount) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ settings, users, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const found = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      setError('Invalid username or password. Check credentials or ask the Sports Teacher to reset your password.');
      return;
    }
    onLogin(found);
  };

  const quickLogin = (user: UserAccount) => {
    onLogin(user);
  };

  const adminUser = users.find((u) => u.role === 'admin');
  const sampleCoaches = users.filter((u) => u.role === 'coach').slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F6F8F6] flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Identity Panel */}
        <div className="lg:col-span-6 rounded-2xl bg-emerald-950 text-white p-7 sm:p-10 flex flex-col justify-between border border-emerald-900">
          <div>
            <div className="inline-flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center shrink-0">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  MANGO
                </h1>
                <p className="text-xs text-amber-300 font-medium">
                  School Sports Management System
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-emerald-800/80 pt-6">
              <div className="text-xs font-medium text-emerald-300">
                {settings.county} · {settings.subCounty}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1 text-balance">
                {settings.schoolName}
              </h2>
              <p className="mt-3 text-sm text-emerald-100/90 leading-relaxed max-w-md">
                Manage students, coaches, school teams, termly fitness records, equipment inventory, field marking guides, and fixtures in one offline-ready workspace.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-emerald-800/80 pt-6 text-xs text-emerald-100">
            <div>
              <div className="font-semibold text-amber-300">Offline-First</div>
              <div className="mt-1 text-emerald-200/90">
                Saves all data directly on this device for low-internet fields.
              </div>
            </div>
            <div>
              <div className="font-semibold text-amber-300">Role-Scoped</div>
              <div className="mt-1 text-emerald-200/90">
                Sports Teacher controls all sports; Coaches see their assigned sports.
              </div>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="lg:col-span-6 rounded-2xl bg-white p-7 sm:p-10 border border-slate-200 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Sign In to Your Account</h2>
            <p className="mt-1 text-sm text-slate-600">
              Enter your school username and password provided by the Sports Teacher.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="login-username" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Username
                </label>
                <input
                  id="login-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g., admin or g.wanjiku"
                  autoComplete="username"
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                  required
                />
              </div>

              <div>
                <label htmlFor="login-password" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 pr-12 text-base text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[50px] rounded-xl bg-emerald-900 px-5 text-base font-semibold text-white hover:bg-emerald-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <KeyRound className="h-5 w-5 text-amber-300" />
                Sign In
              </button>
            </form>
          </div>

          {/* Quick Demo Access */}
          <div className="mt-8 border-t border-slate-200 pt-5">
            <div className="text-xs font-semibold text-slate-600 mb-3">
              Quick Demo Sign-In (Saved Local Accounts)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {adminUser && (
                <button
                  type="button"
                  onClick={() => quickLogin(adminUser)}
                  className="min-h-[48px] rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-left hover:bg-emerald-100/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-950">
                    <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span className="truncate">Admin: {adminUser.name}</span>
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-emerald-800">
                    {adminUser.username} / {adminUser.password}
                  </div>
                </button>
              )}

              {sampleCoaches.map((coach) => (
                <button
                  key={coach.id}
                  type="button"
                  onClick={() => quickLogin(coach)}
                  className="min-h-[48px] rounded-xl border border-amber-200 bg-amber-50/60 px-3.5 py-2.5 text-left hover:bg-amber-100/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <Users className="h-4 w-4 text-amber-700 shrink-0" />
                    <span className="truncate">{coach.name}</span>
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-700">
                    {coach.username} / {coach.password}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
