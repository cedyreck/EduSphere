
import { UserRole, UserProfile, Student, Class, Subject, Grade, FeeRecord } from '../types';

export const mockUsers: UserProfile[] = [
  { id: '1', email: 'admin@school.com', fullName: 'Sarah Jenkins', role: UserRole.ADMIN, avatarUrl: 'https://picsum.photos/seed/admin/200' },
  { id: '2', email: 'teacher@school.com', fullName: 'Marcus Aurelius', role: UserRole.TEACHER, avatarUrl: 'https://picsum.photos/seed/teacher/200' },
  { id: '3', email: 'finance@school.com', fullName: 'Emily Cash', role: UserRole.FINANCE, avatarUrl: 'https://picsum.photos/seed/finance/200' },
  { id: '4', email: 'student@school.com', fullName: 'John Doe', role: UserRole.STUDENT, avatarUrl: 'https://picsum.photos/seed/student/200' },
];

export const mockClasses: Class[] = [
  { id: 'c1', name: 'Grade 10A', gradeLevel: '10', section: 'A', teacherId: '2' },
  { id: 'c2', name: 'Grade 10B', gradeLevel: '10', section: 'B', teacherId: '2' },
  { id: 'c3', name: 'Grade 11A', gradeLevel: '11', section: 'A', teacherId: '5' },
];

export const mockStudents: Student[] = [
  { id: 's1', fullName: 'Alice Johnson', classId: 'c1', rollNumber: '101', parentId: 'p1', status: 'active' },
  { id: 's2', fullName: 'Bob Smith', classId: 'c1', rollNumber: '102', parentId: 'p1', status: 'active' },
  { id: 's3', fullName: 'Charlie Brown', classId: 'c2', rollNumber: '201', parentId: 'p2', status: 'active' },
];

export const mockSubjects: Subject[] = [
  { id: 'sub1', name: 'Mathematics', code: 'MATH10', teacherId: '2' },
  { id: 'sub2', name: 'Physics', code: 'PHYS10', teacherId: '2' },
  { id: 'sub3', name: 'History', code: 'HIST10', teacherId: '2' },
];

export const mockFees: FeeRecord[] = [
  { id: 'f1', studentId: 's1', amount: 1200, paidAmount: 1200, dueDate: '2024-05-01', status: 'paid', type: 'tuition' },
  { id: 'f2', studentId: 's2', amount: 1200, paidAmount: 400, dueDate: '2024-05-01', status: 'partial', type: 'tuition' },
  { id: 'f3', studentId: 's3', amount: 150, paidAmount: 0, dueDate: '2024-06-15', status: 'unpaid', type: 'miscellaneous' },
];
