
import React, { useState } from 'react';
import { UserRole, UserProfile } from '../types';
import { mockUsers } from '../lib/mockData';

interface LoginProps {
  onLogin: (user: UserProfile) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const user = mockUsers.find(u => u.email === email) || mockUsers[0];
      onLogin(user);
      setIsLoading(false);
    }, 1000);
  };

  const quickLogin = (role: UserRole) => {
    const user = mockUsers.find(u => u.role === role) || mockUsers[0];
    onLogin(user);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-50 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row shadow-indigo-100 border border-indigo-100">
        <div className="p-8 md:p-12 w-full">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl mx-auto mb-4 shadow-lg shadow-indigo-200">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">EduSphere</h1>
            <p className="text-gray-500 mt-2 font-medium">Modern School Management System</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
              <div className="relative">
                <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input
                  type="email"
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-medium"
                  placeholder="name@school.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input
                  type="password"
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-medium"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <i className="fa-solid fa-circle-notch animate-spin"></i>
              ) : (
                <>
                  <span>Sign In</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </>
              )}
            </button>
          </form>

          <div className="mt-10">
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-4 text-gray-400 font-bold tracking-widest">Quick Demo Login</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => quickLogin(UserRole.ADMIN)}
                className="py-2 px-3 text-[10px] font-bold uppercase tracking-tighter bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors"
              >
                Admin
              </button>
              <button 
                onClick={() => quickLogin(UserRole.TEACHER)}
                className="py-2 px-3 text-[10px] font-bold uppercase tracking-tighter bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
              >
                Teacher
              </button>
              <button 
                onClick={() => quickLogin(UserRole.STUDENT)}
                className="py-2 px-3 text-[10px] font-bold uppercase tracking-tighter bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
              >
                Student
              </button>
              <button 
                onClick={() => quickLogin(UserRole.FINANCE)}
                className="py-2 px-3 text-[10px] font-bold uppercase tracking-tighter bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
              >
                Finance
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
