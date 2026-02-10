
import React from 'react';
import { UserRole, UserProfile } from '../types';

interface SidebarProps {
  user: UserProfile;
  currentPath: string;
  onNavigate: (path: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, currentPath, onNavigate, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie', roles: Object.values(UserRole) },
    { id: 'students', label: 'Students', icon: 'fa-user-graduate', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.FINANCE] },
    { id: 'teachers', label: 'Teachers', icon: 'fa-chalkboard-teacher', roles: [UserRole.ADMIN] },
    { id: 'academic', label: 'Academic', icon: 'fa-book', roles: [UserRole.ADMIN, UserRole.TEACHER] },
    { id: 'attendance', label: 'Attendance', icon: 'fa-calendar-check', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.PARENT] },
    { id: 'grades', label: 'Grades', icon: 'fa-graduation-cap', roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.PARENT] },
    { id: 'finance', label: 'Finance', icon: 'fa-wallet', roles: [UserRole.ADMIN, UserRole.FINANCE] },
    { id: 'profile', label: 'My Profile', icon: 'fa-user-circle', roles: Object.values(UserRole) },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(user.role));

  return (
    <div className="w-64 bg-indigo-900 text-white min-h-screen flex flex-col transition-all duration-300">
      <div className="p-6 text-2xl font-bold flex items-center gap-3">
        <i className="fa-solid fa-graduation-cap text-indigo-400"></i>
        <span>EduSphere</span>
      </div>
      
      <nav className="flex-1 px-4 py-4">
        <ul className="space-y-2">
          {filteredItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-colors ${
                  currentPath === item.id 
                    ? 'bg-indigo-700 text-white shadow-lg' 
                    : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'
                }`}
              >
                <i className={`fa-solid ${item.icon} w-6 text-center`}></i>
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-indigo-800 space-y-4">
        <div className="flex items-center gap-3 px-2 py-3 bg-indigo-950/50 rounded-xl">
           <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-white overflow-hidden shrink-0">
             <img src={user.avatarUrl || "https://picsum.photos/seed/user/100"} alt="Avatar" className="w-full h-full object-cover" />
           </div>
           <div className="flex-1 overflow-hidden">
             <p className="text-xs font-bold truncate">{user.fullName}</p>
             <p className="text-[10px] text-indigo-400 uppercase font-black tracking-widest">{user.role.replace('_', ' ')}</p>
           </div>
        </div>
        
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-indigo-300 hover:bg-red-500/10 hover:text-red-400 transition-all font-bold text-sm"
        >
          <i className="fa-solid fa-right-from-bracket w-6 text-center"></i>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
