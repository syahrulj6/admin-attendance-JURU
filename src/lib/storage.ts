import type { Attendance } from '../types/attendance';

const STORAGE_KEY = 'attendance_records';

/**
 * Get all attendance records from localStorage
 */
export const getAttendances = (): Attendance[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get attendances:', error);
    return [];
  }
};

/**
 * Create a new attendance record
 */
export const createAttendance = (attendance: Omit<Attendance, 'id'>): Attendance => {
  const attendances = getAttendances();
  const newAttendance: Attendance = {
    ...attendance,
    id: Date.now().toString(),
  };
  attendances.push(newAttendance);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attendances));
  return newAttendance;
};

/**
 * Get attendance record by ID
 */
export const getAttendanceById = (id: string): Attendance | undefined => {
  const attendances = getAttendances();
  return attendances.find((a) => a.id === id);
};

/**
 * Update an attendance record
 */
export const updateAttendance = (id: string, attendance: Omit<Attendance, 'id'>): Attendance => {
  const attendances = getAttendances();
  const index = attendances.findIndex((a) => a.id === id);

  if (index === -1) {
    throw new Error('Attendance record not found');
  }

  const updatedAttendance: Attendance = {
    id,
    ...attendance,
  };

  attendances[index] = updatedAttendance;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attendances));
  return updatedAttendance;
};

/**
 * Delete an attendance record by ID
 */
export const deleteAttendance = (id: string): void => {
  const attendances = getAttendances();
  const filtered = attendances.filter((a) => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};
