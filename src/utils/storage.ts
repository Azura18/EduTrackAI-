import { Student, Teacher, AttendanceRecord } from '../types';

const STORAGE_KEYS = {
  STUDENTS: 'edutrack_students',
  TEACHERS: 'edutrack_teachers',
  ATTENDANCE: 'edutrack_attendance',
  CURRENT_USER: 'edutrack_current_user'
};

// Students
export const getStudents = (): Student[] => {
  const students = localStorage.getItem(STORAGE_KEYS.STUDENTS);
  return students ? JSON.parse(students) : [];
};

export const saveStudents = (students: Student[]): void => {
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
};

export const addStudent = (student: Student): void => {
  const students = getStudents();
  students.push(student);
  saveStudents(students);
};

export const removeStudent = (roll: string): boolean => {
  const students = getStudents();
  const filtered = students.filter(s => s.roll !== roll);
  if (filtered.length < students.length) {
    saveStudents(filtered);
    return true;
  }
  return false;
};

export const getStudentByRoll = (roll: string): Student | undefined => {
  const students = getStudents();
  return students.find(s => s.roll === roll);
};

// Teachers
export const getTeachers = (): Teacher[] => {
  const teachers = localStorage.getItem(STORAGE_KEYS.TEACHERS);
  return teachers ? JSON.parse(teachers) : [];
};

export const saveTeachers = (teachers: Teacher[]): void => {
  localStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
};

export const addTeacher = (teacher: Teacher): void => {
  const teachers = getTeachers();
  teachers.push(teacher);
  saveTeachers(teachers);
};

export const removeTeacher = (teacherId: string): boolean => {
  const teachers = getTeachers();
  const filtered = teachers.filter(t => t.teacherId !== teacherId);
  if (filtered.length < teachers.length) {
    saveTeachers(filtered);
    return true;
  }
  return false;
};

export const getTeacherById = (teacherId: string): Teacher | undefined => {
  const teachers = getTeachers();
  return teachers.find(t => t.teacherId === teacherId);
};

// Attendance
export const getAttendance = (): AttendanceRecord[] => {
  const attendance = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
  return attendance ? JSON.parse(attendance) : [];
};

export const saveAttendance = (attendance: AttendanceRecord[]): void => {
  localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
};

export const addAttendanceRecord = (record: AttendanceRecord): void => {
  const attendance = getAttendance();
  attendance.push(record);
  saveAttendance(attendance);
};

export const updateAttendanceRecord = (recordId: string, status: 'present' | 'absent'): boolean => {
  const attendance = getAttendance();
  const recordIndex = attendance.findIndex(r => r.id === recordId);
  if (recordIndex !== -1) {
    attendance[recordIndex].status = status;
    saveAttendance(attendance);
    return true;
  }
  return false;
};

export const getAttendanceByRoll = (roll: string): AttendanceRecord[] => {
  const attendance = getAttendance();
  return attendance.filter(r => r.roll === roll);
};

export const getAttendanceByDate = (date: string): AttendanceRecord[] => {
  const attendance = getAttendance();
  return attendance.filter(r => r.date === date);
};

// Current User
export const getCurrentUser = () => {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: any): void => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
};

export const clearCurrentUser = (): void => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};
// ---------- STUDENTS ----------
export const getAllStudents = (): Student[] => {
  const data = localStorage.getItem('students');
  return data ? JSON.parse(data) : [];
};

// ---------- FACULTIES ----------
export interface Faculty {
  id: string;
  name: string;
  department: string;
  email: string;
  mobile: string;
  createdAt: string;
}

export const addFaculty = (faculty: Faculty) => {
  const faculties = getAllFaculties();
  faculties.push(faculty);
  localStorage.setItem('faculties', JSON.stringify(faculties));
};

export const getAllFaculties = (): Faculty[] => {
  const data = localStorage.getItem('faculties');
  return data ? JSON.parse(data) : [];
};
