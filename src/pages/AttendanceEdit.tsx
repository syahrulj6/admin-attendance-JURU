import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import PageMeta from '../components/PageMeta';
import DashboardLayout from '../layouts/DashboardLayout';
import AttendanceForm from '../components/AttendanceForm';
import { getAttendanceById, updateAttendance } from '../lib/storage';
import type { AttendanceFormData } from '../lib/validation';
import type { Attendance } from '../types/attendance';
import { ArrowLeft, AlertCircle, SquarePen } from 'lucide-react';

export default function AttendanceEdit() {
  const { id } = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const attendance = useMemo<Attendance | undefined>(() => (id ? getAttendanceById(id) : undefined), [id]);

  useEffect(() => {
    if (!attendance) {
      toast.error('Data absensi tidak ditemukan');
      navigate('/');
    }
  }, [attendance, navigate]);

  const handleSubmit = async (data: AttendanceFormData) => {
    if (!id) return;

    setIsLoading(true);
    try {
      updateAttendance(id, data);
      toast.success('Data absensi berhasil diperbarui');
      navigate('/');
    } catch (error) {
      toast.error('Gagal memperbarui data absensi');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!attendance) {
    return (
      <DashboardLayout>
        <PageMeta title="Data Tidak Ditemukan" description="Data absensi yang dicari tidak tersedia." />
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <AlertCircle size={20} className="me-2" />
          <div>
            <strong>Tidak ditemukan!</strong> Data absensi yang dicari tidak tersedia.
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <PageMeta title="Edit Absensi" description="Perbarui data absensi karyawan yang sudah tersimpan agar tetap akurat dan konsisten." />
      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="page-header-card mb-4">
            <button className="btn btn-light btn-sm mb-3" onClick={() => navigate('/')}>
              <ArrowLeft size={16} className="me-1" />
              Kembali ke data absensi
            </button>
            <div className="page-header-grid">
              <div>
                <div className="page-eyebrow">Ubah Data</div>
                <h2 className="page-title">Perbarui Absensi Karyawan</h2>
                <p className="page-description">Sesuaikan data kehadiran yang sudah tersimpan.</p>
              </div>
              <div className="page-icon-badge">
                <SquarePen size={24} />
              </div>
            </div>
          </div>

          <div className="card section-card shadow-sm">
            <div className="card-body p-4 p-lg-5">
              <AttendanceForm onSubmit={handleSubmit} initialData={attendance} isLoading={isLoading} onCancel={() => navigate('/')} />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
