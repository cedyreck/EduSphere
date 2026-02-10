
import React, { useState } from 'react';
import { mockStudents, mockClasses } from '../lib/mockData';
import { Student } from '../types';

const Students: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('all');

  const filteredStudents = mockStudents.filter(s => {
    const matchesSearch = s.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = filterClass === 'all' || s.classId === filterClass;
    return matchesSearch && matchesClass;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Directory</h1>
          <p className="text-gray-500">Manage student records, enrollments, and profiles.</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 self-start shadow-lg shadow-indigo-100">
          <i className="fa-solid fa-user-plus"></i>
          Enroll Student
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input 
              type="text" 
              placeholder="Search by name, roll number, or ID..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select 
              className="px-4 py-3 bg-gray-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500"
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
            >
              <option value="all">All Classes</option>
              {mockClasses.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <button className="px-4 py-3 bg-gray-50 text-gray-600 border-none rounded-xl hover:bg-gray-100 transition-all">
              <i className="fa-solid fa-filter"></i>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-4 py-4 font-semibold text-gray-400 text-sm uppercase tracking-wider">Student</th>
                <th className="px-4 py-4 font-semibold text-gray-400 text-sm uppercase tracking-wider">Class</th>
                <th className="px-4 py-4 font-semibold text-gray-400 text-sm uppercase tracking-wider">Roll No</th>
                <th className="px-4 py-4 font-semibold text-gray-400 text-sm uppercase tracking-wider">Status</th>
                <th className="px-4 py-4 font-semibold text-gray-400 text-sm uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                        {student.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{student.fullName}</p>
                        <p className="text-xs text-gray-400">ID: {student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {mockClasses.find(c => c.id === student.classId)?.name}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {student.rollNumber}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><i className="fa-solid fa-eye"></i></button>
                      <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"><i className="fa-solid fa-pen-to-square"></i></button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><i className="fa-solid fa-trash-can"></i></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <i className="fa-solid fa-user-slash text-4xl text-gray-200 mb-4 block"></i>
              <p className="text-gray-500">No students found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Students;
