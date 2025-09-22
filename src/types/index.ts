export interface Student {
  roll: string;
  firstName: string;
  lastName: string;
  age: number;
  dateOfBirth: string;
  parentName: string;
  address: string;
  parentMobile: string;
  studentMobile: string;
  branch: string;
  faceImageBase64?: string;
  facialRatios?: {
    eyeAspectRatio: number;
    faceRatio: number;
    mouthRatio: number;
  };
  createdAt: string;
}

export interface Teacher {
  teacherId: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  contact: string;
  experience: number;
  email: string;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  roll: string;
  date: string;
  time: string;
  status: 'present' | 'absent';
  source: 'face' | 'qr';
  subject?: string;
  createdAt: string;
}

export interface User {
  id: string;
  role: 'admin' | 'faculty' | 'student';
  name: string;
}

export type Branch = 'CSE' | 'ECE' | 'Mechanical' | 'Civil' | 'EEE' | 'CSD' | 'AIML';