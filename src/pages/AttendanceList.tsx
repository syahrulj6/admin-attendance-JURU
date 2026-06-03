import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../layouts/DashboardLayout';
import AttendanceTable from '../components/AttendanceTable';
import Pagination from '../components/Pagination';
import { getAttendances, deleteAttendance } from '../lib/storage';
import type { Attendance } from '../types/attendance';
import { CalendarCheck2, ClipboardList, Clock3, UserRound } from 'lucide-react';

const ITEMS_PER_PAGE = 5;
type SortKey = 'attendanceDate' | 'name' | 'checkIn' | 'checkOut';

const sortOptions: Array<{ value: SortKey; label: string }> = [
  { value: 'attendanceDate', label: 'Tanggal absen terbaru' },
  { value: 'name', label: 'Nama karyawan' },
  { value: 'checkIn', label: 'Jam masuk' },
  { value: 'checkOut', label: 'Jam keluar' },
];

export default function AttendanceList() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('attendanceDate');
  const navigate = useNavigate();

  useEffect(() => {
    loadAttendances();
  }, []);

  const loadAttendances = () => {
    setIsLoading(true);
    try {
      const data = getAttendances();
      setAttendances(data);
      setCurrentPage(1);
    } catch (error) {
      toast.error('Gagal memuat data absensi');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    setIsLoading(true);
    try {
      deleteAttendance(id);
      setAttendances(attendances.filter((a) => a.id !== id));
      toast.success('Data absensi berhasil dihapus');
    } catch (error) {
      toast.error('Gagal menghapus data absensi');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const sortedAttendances = [...attendances].sort((first, second) => {
    if (sortBy === 'attendanceDate') {
      return new Date(second.attendanceDate).getTime() - new Date(first.attendanceDate).getTime();
    }

    return first[sortBy].localeCompare(second[sortBy], 'id-ID', { numeric: true, sensitivity: 'base' });
  });

  // Pagination logic
  const totalPages = Math.ceil(sortedAttendances.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedData = sortedAttendances.slice(startIndex, endIndex);

  const todayIso = new Date().toISOString().slice(0, 10);
  const todayCount = attendances.filter((record) => record.attendanceDate === todayIso).length;
  const presentRate = attendances.length === 0 ? 0 : Math.round((todayCount / attendances.length) * 100);
  const latestRecord = sortedAttendances[0];

  return (
    <DashboardLayout>
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-card-label">Total Data</div>
          <div className="stat-card-value">{attendances.length}</div>
          <div className="stat-card-subtext d-flex align-items-center gap-2">
            <ClipboardList size={16} /> Semua absensi tersimpan
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-label">Hari Ini</div>
          <div className="stat-card-value">{todayCount}</div>
          <div className="stat-card-subtext d-flex align-items-center gap-2">
            <CalendarCheck2 size={16} /> Sesuai tanggal hari ini
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-label">Rasio Hari Ini</div>
          <div className="stat-card-value">{presentRate}%</div>
          <div className="stat-card-subtext d-flex align-items-center gap-2">
            <UserRound size={16} /> Dibanding total data
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-label">Jam Masuk Terakhir</div>
          <div className="stat-card-value">{latestRecord ? latestRecord.checkIn : '--:--'}</div>
          <div className="stat-card-subtext d-flex align-items-center gap-2">
            <Clock3 size={16} /> Berdasarkan urutan saat ini
          </div>
        </div>
      </div>

      <div className="card section-card shadow-sm">
        <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom">
          <h5 className="card-title m-0 d-flex align-items-center gap-2">
            Data Absensi
            <span className="badge text-bg-primary">{attendances.length}</span>
          </h5>
          <div className="d-flex align-items-center gap-2">
            <label htmlFor="sortBy" className="text-body-secondary small mb-0">
              Urutkan
            </label>
            <select
              id="sortBy"
              className="form-select form-select-sm sort-select"
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value as SortKey);
                setCurrentPage(1);
              }}
              disabled={isLoading}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="card-body">
          {attendances.length === 0 ? (
            <div className="alert alert-info text-center py-5">
              <h6>Belum ada data absensi</h6>
              <button className="btn btn-primary mt-3" onClick={() => navigate('/create')}>
                Tambah Data Pertama
              </button>
            </div>
          ) : (
            <>
              <AttendanceTable data={paginatedData} onDelete={handleDelete} isLoading={isLoading} />
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} isLoading={isLoading} />
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
