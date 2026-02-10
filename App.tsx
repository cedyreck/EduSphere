
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Academic from './pages/Academic';
import Grades from './pages/Grades';
import Finance from './pages/Finance';
import Login from './pages/Login';
import { UserRole, UserProfile } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentPath, setCurrentPath] = useState('dashboard');

  // Simple local storage persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('edusphere_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    localStorage.setItem('edusphere_user', JSON.stringify(user));
    setCurrentPath('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('edusphere_user');
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentPath) {
      case 'dashboard':
        return <Dashboard role={currentUser.role} />;
      case 'students':
        return <Students />;
      case 'academic':
        return <Academic />;
      case 'grades':
        return <Grades />;
      case 'finance':
        return <Finance />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full py-20 text-gray-400">
            <i className="fa-solid fa-tools text-6xl mb-4"></i>
            <h2 className="text-2xl font-bold">Under Development</h2>
            <p>The {currentPath} module is coming soon.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f9fafb]">
      <Sidebar 
        user={currentUser} 
        currentPath={currentPath} 
        onNavigate={setCurrentPath} 
        onLogout={handleLogout}
      />
      
      <main className="flex-1 overflow-y-auto px-8 py-8 md:px-12 md:py-10">
        <header className="mb-10 flex items-center justify-between">
          <div className="relative w-96">
            <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="w-full bg-white border-none pl-12 pr-4 py-2.5 rounded-2xl shadow-sm text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
               <button className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-gray-400 hover:text-indigo-600 shadow-sm transition-all relative">
                 <i className="fa-solid fa-bell"></i>
                 <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
               </button>
               <button className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-gray-400 hover:text-indigo-600 shadow-sm transition-all">
                 <i className="fa-solid fa-message"></i>
               </button>
            </div>
            
            <div className="h-10 w-[1px] bg-gray-200"></div>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900 leading-none">{currentUser.fullName}</p>
                <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mt-1">{currentUser.role.replace('_', ' ')}</p>
              </div>
              <button className="w-11 h-11 rounded-xl overflow-hidden shadow-md ring-2 ring-white">
                <img src={currentUser.avatarUrl || "https://picsum.photos/seed/user/100"} alt="Profile" className="w-full h-full object-cover" />
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default App;
