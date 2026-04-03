import React, { useState } from 'react';
import { User, Lock, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('C250023');
  const [password, setPassword] = useState('password');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-brand-light flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 transition-shadow">
        <div className="flex flex-col items-center mb-8">
          <div className="mb-2 text-brand-900 border-b border-gray-100 pb-4 w-full flex flex-col items-center">
            <img src="/inn-login.png" alt="Innexia Logo" className="h-[120px] object-contain mb-4" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mt-4">Welcome to Innexia</h2>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Username <span className="text-red-500">*</span>
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-0 top-0 bottom-0 w-12 flex items-center justify-center bg-slate-50 border border-r-0 border-slate-200 rounded-l-md text-slate-400">
                <User size={18} />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-14 pr-4 py-3 bg-brand-light/50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-colors outline-none text-slate-700 font-medium"
                placeholder="Enter Username"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-0 top-0 bottom-0 w-12 flex items-center justify-center bg-slate-50 border border-r-0 border-slate-200 rounded-l-md text-slate-400">
                <Lock size={18} />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-14 pr-4 py-3 bg-brand-light/50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-colors outline-none text-slate-700 font-medium tracking-widest"
                placeholder="••••••••"
                required
              />
            </div>
            <div className="flex justify-end mt-2">
              <a href="#" className="text-sm text-slate-500 hover:text-brand-blue transition-colors font-medium">
                Forgot Password?
              </a>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-900 hover:bg-brand-800 text-white font-semibold py-3.5 px-4 rounded-md transition-colors shadow-lg shadow-brand-900/30"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
