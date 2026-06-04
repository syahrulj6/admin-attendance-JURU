import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import PageMeta from '../components/PageMeta';
import DashboardLayout from '../layouts/DashboardLayout';
import AttendanceForm from '../components/AttendanceForm';
import { createAttendance } from '../lib/storage';
import type { AttendanceFormData } from '../lib/validation';
import { ArrowLeft, CalendarPlus } from 'lucide-react';

export default function AttendanceCreate() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (data: AttendanceFormData) => {
    setIsLoading(true);
    try {
      createAttendance(data);
      toast.success('Data absensi berhasil disimpan');
      navigate('/');
    } catch (error) {
      toast.error('Gagal menyimpan data absensi');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <PageMeta title="Tambah Absensi" description="Buat data absensi baru untuk karyawan dengan informasi yang lengkap dan mudah ditinjau kembali." />
      <div className="row justify-content-center create-attendance-page">
        <div className="col-12 col-xl-10">
          <div className="page-header-card mb-4">
            <button className="btn btn-light btn-sm mb-3" onClick={() => navigate('/')}>
              <ArrowLeft size={16} className="me-1" />
              Kembali ke data absensi
            </button>
            <div className="page-header-grid">
              <div>
                <div className="page-eyebrow">Input Data</div>
                <h2 className="page-title">Tambah Absensi Karyawan</h2>
                <p className="page-description">Isi data kehadiran karyawan dengan lengkap agar mudah ditinjau kembali.</p>
              </div>
              <div className="page-icon-badge">
                <CalendarPlus size={24} />
              </div>
            </div>
          </div>

          <div className="card section-card shadow-sm">
            <div className="card-body p-4 p-lg-5">
              <AttendanceForm onSubmit={handleSubmit} isLoading={isLoading} onCancel={() => navigate('/')} />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
