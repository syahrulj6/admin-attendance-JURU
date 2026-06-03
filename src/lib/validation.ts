import { z } from 'zod';

export const attendanceSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter').max(100, 'Nama maksimal 100 karakter'),
  address: z.string().min(5, 'Alamat minimal 5 karakter').max(200, 'Alamat maksimal 200 karakter'),
  gender: z.enum(['Male', 'Female']),
  attendanceDate: z.string().min(1, 'Tanggal absen wajib diisi'),
  checkIn: z
    .string()
    .min(1, 'Jam masuk wajib diisi')
    .regex(/^\d{2}:\d{2}$/, 'Jam masuk harus dalam format JJ:MM'),
  checkOut: z
    .string()
    .min(1, 'Jam keluar wajib diisi')
    .regex(/^\d{2}:\d{2}$/, 'Jam keluar harus dalam format JJ:MM'),
});

export type AttendanceFormData = z.infer<typeof attendanceSchema>;
