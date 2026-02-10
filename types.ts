
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
  FINANCE = 'FINANCE'
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Student {
  id: string;
  fullName: string;
  classId: string;
  rollNumber: string;
  parentId: string;
  status: 'active' | 'graduated' | 'inactive';
}

export interface Class {
  id: string;
  name: string;
  gradeLevel: string;
  section: string;
  teacherId: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  teacherId: string;
}

export interface Grade {
  id: string;
  studentId: string;
  subjectId: string;
  score: number;
  term: string;
  date: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  subjectId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
}

export interface FeeRecord {
  id: string;
  studentId: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: 'paid' | 'partial' | 'unpaid';
  type: 'tuition' | 'registration' | 'miscellaneous';
}
