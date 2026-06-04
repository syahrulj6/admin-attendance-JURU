import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { attendanceSchema, type AttendanceFormData } from '../lib/validation';
import type { Attendance } from '../types/attendance';

interface AttendanceFormProps {
  onSubmit: (data: AttendanceFormData) => void;
  initialData?: Attendance;
  isLoading?: boolean;
  onCancel?: () => void;
}

const padDatePart = (value: number) => value.toString().padStart(2, '0');

const getCurrentAttendanceDefaults = () => {
  const now = new Date();
  const currentTime = `${padDatePart(now.getHours())}:${padDatePart(now.getMinutes())}`;

  return {
    attendanceDate: `${now.getFullYear()}-${padDatePart(now.getMonth() + 1)}-${padDatePart(now.getDate())}`,
    checkIn: currentTime,
    checkOut: currentTime,
  };
};

export default function AttendanceForm({ onSubmit, initialData, isLoading = false, onCancel }: AttendanceFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AttendanceFormData>({
    resolver: zodResolver(attendanceSchema),
    defaultValues: initialData
      ? {
          name: initialData.name,
          address: initialData.address,
          gender: initialData.gender,
          attendanceDate: initialData.attendanceDate,
          checkIn: initialData.checkIn,
          checkOut: initialData.checkOut,
        }
      : getCurrentAttendanceDefaults(),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="admin-form">
      <div className="row g-4">
        <div className="col-12">
          <div className="form-section-title">Data Karyawan</div>
        </div>

        <div className="col-md-6">
          <label htmlFor="name" className="form-label">
            Nama <span className="text-danger">*</span>
          </label>
          <input {...register('name')} type="text" className={`form-control form-control-lg ${errors.name ? 'is-invalid' : ''}`} id="name" placeholder="Masukkan nama lengkap" />
          {errors.name && <div className="invalid-feedback d-block">{errors.name.message}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="gender" className="form-label">
            Jenis Kelamin <span className="text-danger">*</span>
          </label>
          <select {...register('gender')} className={`form-select form-select-lg ${errors.gender ? 'is-invalid' : ''}`} id="gender">
            <option value="">Pilih jenis kelamin</option>
            <option value="Male">Laki-laki</option>
            <option value="Female">Perempuan</option>
          </select>
          {errors.gender && <div className="invalid-feedback d-block">{errors.gender.message}</div>}
        </div>

        <div className="col-12">
          <label htmlFor="address" className="form-label">
            Alamat <span className="text-danger">*</span>
          </label>
          <textarea {...register('address')} className={`form-control ${errors.address ? 'is-invalid' : ''}`} id="address" placeholder="Masukkan alamat lengkap" rows={4} />
          <div className="form-hint">Gunakan alamat yang lengkap agar data mudah ditinjau.</div>
          {errors.address && <div className="invalid-feedback d-block">{errors.address.message}</div>}
        </div>

        <div className="col-12">
          <div className="form-section-title">Detail Absensi</div>
        </div>

        <div className="col-md-4">
          <label htmlFor="attendanceDate" className="form-label">
            Tanggal Absen <span className="text-danger">*</span>
          </label>
          <input {...register('attendanceDate')} type="date" className={`form-control ${errors.attendanceDate ? 'is-invalid' : ''}`} id="attendanceDate" />
          {errors.attendanceDate && <div className="invalid-feedback d-block">{errors.attendanceDate.message}</div>}
        </div>

        <div className="col-md-4">
          <label htmlFor="checkIn" className="form-label">
            Jam Masuk <span className="text-danger">*</span>
          </label>
          <input
            {...register('checkIn')}
            type="text"
            inputMode="numeric"
            pattern="[0-9]{2}:[0-9]{2}"
            maxLength={5}
            placeholder="HH:MM"
            className={`form-control ${errors.checkIn ? 'is-invalid' : ''}`}
            id="checkIn"
          />
          {errors.checkIn && <div className="invalid-feedback d-block">{errors.checkIn.message}</div>}
        </div>

        <div className="col-md-4">
          <label htmlFor="checkOut" className="form-label">
            Jam Keluar <span className="text-danger">*</span>
          </label>
          <input
            {...register('checkOut')}
            type="text"
            inputMode="numeric"
            pattern="[0-9]{2}:[0-9]{2}"
            maxLength={5}
            placeholder="HH:MM"
            className={`form-control ${errors.checkOut ? 'is-invalid' : ''}`}
            id="checkOut"
          />
          {errors.checkOut && <div className="invalid-feedback d-block">{errors.checkOut.message}</div>}
        </div>

        <div className="col-12 pt-2">
          <div className="form-actions">
            {onCancel && (
              <button type="button" className="btn btn-light btn-lg" onClick={onCancel} disabled={isLoading}>
                Batal
              </button>
            )}
            <button type="submit" className="btn btn-primary btn-lg px-4" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Menyimpan...
                </>
              ) : (
                'Simpan Data'
              )}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
