
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import DashboardCard from '../components/DashboardCard';
import { UserRole } from '../types';

const dataPerformance = [
  { name: 'Term 1', math: 85, science: 78, history: 92 },
  { name: 'Term 2', math: 88, science: 82, history: 85 },
  { name: 'Term 3', math: 92, science: 89, history: 90 },
  { name: 'Final', math: 95, science: 91, history: 94 },
];

const dataAttendance = [
  { name: 'Mon', present: 95, absent: 5 },
  { name: 'Tue', present: 98, absent: 2 },
  { name: 'Wed', present: 92, absent: 8 },
  { name: 'Thu', present: 97, absent: 3 },
  { name: 'Fri', present: 88, absent: 12 },
];

const dataFinance = [
  { name: 'Paid', value: 750, color: '#10b981' },
  { name: 'Unpaid', value: 200, color: '#ef4444' },
  { name: 'Partial', value: 50, color: '#f59e0b' },
];

const Dashboard: React.FC<{ role: UserRole }> = ({ role }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Academic Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-50">
            <i className="fa-solid fa-download mr-2"></i> Report
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-plus mr-2"></i> New Entry
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Total Students" 
          value="1,248" 
          icon="fa-users" 
          trend="+5.2%" 
          color="bg-blue-50 text-blue-600"
        />
        <DashboardCard 
          title="Attendance Rate" 
          value="94.2%" 
          icon="fa-calendar-check" 
          trend="+0.8%" 
          color="bg-green-50 text-green-600"
        />
        <DashboardCard 
          title="Avg. Grade" 
          value="B+" 
          icon="fa-award" 
          trend="-2.1%" 
          color="bg-purple-50 text-purple-600"
        />
        <DashboardCard 
          title="Pending Fees" 
          value="$45,280" 
          icon="fa-money-bill-wave" 
          color="bg-orange-50 text-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800">Academic Performance Trends</h3>
            <select className="bg-gray-50 border-none rounded-lg text-sm px-3 py-1 outline-none">
              <option>Year 2024</option>
              <option>Year 2023</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataPerformance}>
                <defs>
                  <linearGradient id="colorMath" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="math" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorMath)" />
                <Area type="monotone" dataKey="science" stroke="#10b981" strokeWidth={3} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Financial Status</h3>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataFinance}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataFinance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-gray-900">$1M+</span>
              <span className="text-xs text-gray-400">Total Revenue</span>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {dataFinance.map(item => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-semibold">${item.value}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Attendance Distribution</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataAttendance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="present" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-6">
             <h3 className="font-bold text-gray-800">Recent Announcements</h3>
             <button className="text-indigo-600 text-sm font-semibold">View All</button>
          </div>
          <div className="space-y-4">
            {[
              { id: 1, title: 'Annual Sports Day Registration', date: '2 hours ago', tag: 'Event', color: 'bg-blue-100 text-blue-600' },
              { id: 2, title: 'Term 2 Final Exam Schedule', date: '5 hours ago', tag: 'Academic', color: 'bg-purple-100 text-purple-600' },
              { id: 3, title: 'New Science Laboratory Inauguration', date: 'Yesterday', tag: 'Campus', color: 'bg-green-100 text-green-600' },
              { id: 4, title: 'Summer Vacation Dates Announced', date: '2 days ago', tag: 'Admin', color: 'bg-gray-100 text-gray-600' },
            ].map(item => (
              <div key={item.id} className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                  <i className="fa-solid fa-bell"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{item.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">{item.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 uppercase tracking-tight">{item.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
