import type { Attendance } from '../types/attendance';
import { Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AttendanceTableProps {
  data: Attendance[];
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

const genderLabels: Record<Attendance['gender'], string> = {
  Male: 'Laki-laki',
  Female: 'Perempuan',
};

export default function AttendanceTable({ data, onDelete, isLoading = false }: AttendanceTableProps) {
  if (data.length === 0) {
    return (
      <div className="alert alert-info text-center py-5">
        <p className="m-0">Belum ada data absensi. Tambahkan data untuk memulai.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle attendance-table">
        <thead>
          <tr>
            <th className="text-center" style={{ width: '5%' }}>
              #
            </th>
            <th style={{ width: '15%' }}>Nama</th>
            <th style={{ width: '20%' }}>Alamat</th>
            <th className="text-center" style={{ width: '10%' }}>
              Jenis Kelamin
            </th>
            <th className="text-center" style={{ width: '15%' }}>
              Tanggal
            </th>
            <th className="text-center" style={{ width: '10%' }}>
              Jam Masuk
            </th>
            <th className="text-center" style={{ width: '10%' }}>
              Jam Keluar
            </th>
            <th className="text-center" style={{ width: '15%' }}>
              Aksi
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((record, index) => (
            <tr key={record.id}>
              <td className="text-center text-muted small" data-label="#">
                {index + 1}
              </td>
              <td className="fw-semibold employee-name-cell" data-label="Nama">
                {record.name}
              </td>
              <td className="small text-muted address-cell" data-label="Alamat">
                {record.address}
              </td>
              <td className="text-center" data-label="Jenis Kelamin">
                <span className="badge bg-light text-dark">{genderLabels[record.gender]}</span>
              </td>
              <td className="text-center" data-label="Tanggal">
                {new Date(record.attendanceDate).toLocaleDateString('id-ID', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </td>
              <td className="text-center" data-label="Jam Masuk">
                <span className="badge bg-success">{record.checkIn}</span>
              </td>
              <td className="text-center" data-label="Jam Keluar">
                <span className="badge bg-warning text-dark">{record.checkOut}</span>
              </td>
              <td className="text-center table-actions" data-label="Aksi">
                <Link
                  to={`/edit/${record.id}`}
                  className={`btn btn-sm btn-outline-primary me-2 action-btn ${isLoading ? 'disabled' : ''}`}
                  onClick={(e) => isLoading && e.preventDefault()}
                  title={`Ubah ${record.name}`}
                  aria-label={`Ubah data ${record.name}`}
                >
                  <Edit size={16} />
                </Link>
                <button
                  className="btn btn-sm btn-outline-danger action-btn"
                  onClick={() => {
                    if (window.confirm(`Hapus data absensi ${record.name}?`)) {
                      onDelete(record.id);
                    }
                  }}
                  disabled={isLoading}
                  title={`Hapus ${record.name}`}
                  aria-label={`Hapus data ${record.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
