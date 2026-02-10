
import React from 'react';
import { mockStudents, mockSubjects } from '../lib/mockData';

const Grades: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assessment & Grading</h1>
          <p className="text-gray-500">Record marks, manage terms, and generate report cards.</p>
        </div>
        <div className="flex gap-3">
           <button className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50">Config Weights</button>
           <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-md">Record Grades</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">Select Subject</h3>
              <div className="space-y-2">
                {mockSubjects.map(sub => (
                  <button key={sub.id} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-indigo-50 text-left transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 group-hover:bg-white flex items-center justify-center text-xs text-gray-500 group-hover:text-indigo-600">
                      {sub.code}
                    </div>
                    <span className="font-semibold text-gray-700 text-sm">{sub.name}</span>
                  </button>
                ))}
              </div>
           </div>
           
           <div className="bg-indigo-600 p-6 rounded-2xl text-white">
              <h3 className="font-bold mb-2">Term Closure</h3>
              <p className="text-xs text-indigo-100 mb-4">Term 1 ends in 12 days. Ensure all grades are entered before lock.</p>
              <div className="w-full bg-indigo-500 h-2 rounded-full overflow-hidden">
                <div className="bg-white h-full w-[85%]"></div>
              </div>
              <p className="text-[10px] mt-2 text-right font-bold uppercase tracking-widest">85% Processed</p>
           </div>
        </div>

        <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Student Scores: Mathematics (MATH10)</h2>
              <div className="flex items-center gap-4">
                 <span className="text-xs font-bold text-gray-400 uppercase">Assessment: Final Exam</span>
                 <button className="p-2 text-gray-400 hover:text-indigo-600"><i className="fa-solid fa-ellipsis-vertical"></i></button>
              </div>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="border-b border-gray-50">
                    <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Student Name</th>
                    <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Class</th>
                    <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Test 1 (20%)</th>
                    <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Mid (30%)</th>
                    <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Final (50%)</th>
                    <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Total</th>
                    <th className="pb-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Grade</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                 {mockStudents.slice(0, 8).map(student => (
                   <tr key={student.id} className="hover:bg-gray-50/50">
                     <td className="py-4 font-bold text-gray-800 text-sm">{student.fullName}</td>
                     <td className="py-4 text-xs text-gray-500">10A</td>
                     <td className="py-4"><input type="text" defaultValue="18" className="w-12 px-2 py-1 bg-gray-50 border-none rounded-lg text-xs font-bold focus:ring-1 focus:ring-indigo-500" /></td>
                     <td className="py-4"><input type="text" defaultValue="25" className="w-12 px-2 py-1 bg-gray-50 border-none rounded-lg text-xs font-bold focus:ring-1 focus:ring-indigo-500" /></td>
                     <td className="py-4"><input type="text" defaultValue="42" className="w-12 px-2 py-1 bg-gray-50 border-none rounded-lg text-xs font-bold focus:ring-1 focus:ring-indigo-500" /></td>
                     <td className="py-4 font-bold text-indigo-600 text-sm">85</td>
                     <td className="py-4 font-black text-gray-900">A</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
           
           <div className="mt-8 flex justify-end gap-3">
              <button className="px-6 py-2 rounded-xl text-sm font-bold text-gray-500 bg-gray-100 hover:bg-gray-200">Reset</button>
              <button className="px-6 py-2 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100">Save Changes</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Grades;
