
import React from 'react';
import { mockClasses, mockSubjects } from '../lib/mockData';

const Academic: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Academic Management</h1>
        <p className="text-gray-500 mt-1">Configure classes, subjects, and schedules.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Class Sections</h2>
            <button className="text-indigo-600 text-sm font-bold flex items-center gap-1">
              <i className="fa-solid fa-plus-circle"></i> Add Class
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mockClasses.map(cls => (
              <div key={cls.id} className="p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all group">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{cls.name}</h4>
                    <p className="text-sm text-gray-500">Grade Level: {cls.gradeLevel}</p>
                  </div>
                  <span className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                    {cls.section}
                  </span>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-400">Class Teacher</span>
                  <span className="text-xs font-bold text-gray-700">Mr. Marcus Aurelius</span>
                </div>
                <div className="mt-3 flex gap-2">
                   <button className="flex-1 py-2 rounded-lg bg-gray-50 text-xs font-bold text-gray-600 hover:bg-gray-100">Schedule</button>
                   <button className="flex-1 py-2 rounded-lg bg-indigo-50 text-xs font-bold text-indigo-600 hover:bg-indigo-100">Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
           <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Subjects Repository</h2>
            <button className="text-indigo-600 text-sm font-bold flex items-center gap-1">
              <i className="fa-solid fa-plus-circle"></i> New Subject
            </button>
          </div>
          <div className="space-y-3">
            {mockSubjects.map(sub => (
              <div key={sub.id} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 group hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-100 transition-all">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-xl text-indigo-500">
                  <i className={`fa-solid ${sub.name === 'Mathematics' ? 'fa-calculator' : sub.name === 'Physics' ? 'fa-flask' : 'fa-monument'}`}></i>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{sub.name}</h4>
                  <p className="text-xs text-gray-400">Course Code: {sub.code}</p>
                </div>
                <div className="text-right">
                   <span className="block text-xs font-bold text-gray-700">04 Credits</span>
                   <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Mandatory</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Weekly Academic Schedule</h2>
        <div className="grid grid-cols-6 gap-px bg-gray-100 rounded-xl overflow-hidden border border-gray-100">
           {['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
             <div key={day} className="bg-gray-50 p-4 text-center text-xs font-bold text-gray-500 uppercase tracking-widest">{day}</div>
           ))}
           {[
             { time: '08:00', slots: ['Math', 'Physics', 'History', 'Math', 'Science'] },
             { time: '09:00', slots: ['English', 'Math', 'PE', 'History', 'English'] },
             { time: '10:00', slots: ['Physics', 'Science', 'English', 'Math', 'Physics'] },
             { time: '11:00', slots: ['Lunch Break', 'Lunch Break', 'Lunch Break', 'Lunch Break', 'Lunch Break'], isBreak: true },
             { time: '12:00', slots: ['Art', 'Music', 'History', 'Geography', 'PE'] },
           ].map((row, i) => (
             <React.Fragment key={i}>
                <div className="bg-white p-4 text-center text-sm font-bold text-gray-400 flex items-center justify-center">{row.time}</div>
                {row.slots.map((slot, j) => (
                  <div key={j} className={`bg-white p-4 text-center text-sm font-medium ${row.isBreak ? 'bg-gray-50 text-gray-300 italic' : 'text-gray-700'}`}>
                    {slot}
                  </div>
                ))}
             </React.Fragment>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Academic;
