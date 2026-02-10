
import React from 'react';
import { mockFees, mockStudents } from '../lib/mockData';

const Finance: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Financial Management</h1>
          <p className="text-gray-500">Invoices, fee collection, and scholarships.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl font-bold text-gray-600 hover:bg-gray-50 flex items-center gap-2">
            <i className="fa-solid fa-file-invoice-dollar"></i> Generate Invoices
          </button>
          <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-100">
            <i className="fa-solid fa-hand-holding-dollar"></i> Collect Payment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center text-xl">
               <i className="fa-solid fa-arrow-trend-up"></i>
            </div>
            <div>
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Collected</p>
               <h3 className="text-xl font-black text-gray-800">$124,500</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center text-xl">
               <i className="fa-solid fa-arrow-trend-down"></i>
            </div>
            <div>
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Outstanding</p>
               <h3 className="text-xl font-black text-gray-800">$45,280</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
               <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <div>
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Scholarships</p>
               <h3 className="text-xl font-black text-gray-800">$12,000</h3>
            </div>
         </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-bold text-gray-800">Recent Fee Transactions</h3>
          <div className="flex items-center gap-3">
             <input type="text" placeholder="Search invoices..." className="px-4 py-2 bg-gray-50 border-none rounded-lg text-sm" />
             <button className="p-2 text-gray-400 hover:text-indigo-600"><i className="fa-solid fa-filter"></i></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
             <thead>
                <tr className="bg-gray-50/50">
                   <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Invoice #</th>
                   <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Student</th>
                   <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Due Date</th>
                   <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                   <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                   <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-50">
                {mockFees.map(fee => {
                  const student = mockStudents.find(s => s.id === fee.studentId);
                  return (
                    <tr key={fee.id} className="hover:bg-gray-50/50 group transition-all">
                      <td className="px-6 py-4 font-bold text-indigo-600 text-sm">#INV-2024-{fee.id.toUpperCase()}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-bold text-gray-800">{student?.fullName}</div>
                        <div className="text-[10px] text-gray-400">Class 10A</div>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-gray-500">{fee.dueDate}</td>
                      <td className="px-6 py-4 font-black text-gray-900 text-sm">${fee.amount.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          fee.status === 'paid' ? 'bg-green-100 text-green-700' :
                          fee.status === 'partial' ? 'bg-orange-100 text-orange-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {fee.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
                           <i className="fa-solid fa-ellipsis-vertical"></i>
                         </button>
                      </td>
                    </tr>
                  )
                })}
             </tbody>
          </table>
        </div>
        <div className="p-6 bg-gray-50/50 flex items-center justify-between">
           <p className="text-xs text-gray-400 font-medium">Showing 10 of 150 invoices</p>
           <div className="flex gap-2">
              <button className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-indigo-600 transition-all"><i className="fa-solid fa-chevron-left text-xs"></i></button>
              <button className="w-8 h-8 rounded-lg bg-indigo-600 border border-indigo-600 flex items-center justify-center text-white text-xs font-bold">1</button>
              <button className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 text-xs font-bold hover:border-indigo-200">2</button>
              <button className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-indigo-600 transition-all"><i className="fa-solid fa-chevron-right text-xs"></i></button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Finance;
