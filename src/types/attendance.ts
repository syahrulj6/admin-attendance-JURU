export interface Attendance {
  id: string;
  name: string;
  address: string;
  gender: 'Male' | 'Female';
  attendanceDate: string;
  checkIn: string;
  checkOut: string;
}
