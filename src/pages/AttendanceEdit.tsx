import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../layouts/DashboardLayout';
import AttendanceForm from '../components/AttendanceForm';
import { getAttendanceById, updateAttendance } from '../lib/storage';
import type { AttendanceFormData } from '../lib/validation';
import type { Attendance } from '../types/attendance';
import { ArrowLeft, AlertCircle, SquarePen } from 'lucide-react';

export default function AttendanceEdit() {
  const { id } = useParams<{ id: string }>();
  const [attendance, setAttendance] = useState<Attendance | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;

    try {
      const data = getAttendanceById(id);
      if (data) {
        setAttendance(data);
      } else {
        toast.error('Data absensi tidak ditemukan');
        navigate('/');
      }
    } catch (error) {
      toast.error('Gagal memuat data absensi');
      console.error(error);
    } finally {
      setPageLoading(false);
    }
  }, [id, navigate]);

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

  if (pageLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Memuat...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!attendance) {
    return (
      <DashboardLayout>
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
