import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarDays, ClipboardCheck, LayoutDashboard, Menu, PanelLeftClose, PanelLeftOpen, Plus, X } from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const shellClassName = `app-shell${sidebarOpen ? ' sidebar-open' : ''}${sidebarCollapsed ? ' sidebar-collapsed' : ''}`;
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className={shellClassName}>
      <button type="button" className="sidebar-overlay" aria-label="Tutup navigasi" onClick={() => setSidebarOpen(false)} />

      <aside className="app-sidebar">
        <div className="sidebar-brand-wrap">
          <div className="sidebar-brand">
            <div className="brand-mark">A</div>
            <div className="brand-copy">
              <div className="brand-title">Kehadiran</div>
              <div className="brand-subtitle">Panel Admin</div>
            </div>
          </div>

          <button type="button" className="sidebar-close btn btn-link d-md-none" onClick={() => setSidebarOpen(false)} aria-label="Tutup sidebar">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Navigasi utama">
          <div className="sidebar-section-label">Menu</div>
          <Link to="/" className={`sidebar-link ${location.pathname === '/' ? 'active' : ''}`} onClick={closeSidebar}>
            <LayoutDashboard size={18} />
            <span>Ringkasan</span>
          </Link>
          <Link to="/create" className={`sidebar-link ${location.pathname === '/create' ? 'active' : ''}`} onClick={closeSidebar}>
            <CalendarDays size={18} />
            <span>Input Absensi</span>
          </Link>
        </nav>

        <div className="sidebar-divider" aria-hidden="true" />

        <div className="sidebar-panel">
          <div className="sidebar-panel-title">Status Sistem</div>
          <div className="sidebar-panel-value">Pencatatan lokal aktif</div>
          <div className="sidebar-panel-note">Data absensi tersimpan di browser dan siap dikembangkan ke backend.</div>
        </div>

        <div className="sidebar-footer">
          <ClipboardCheck size={16} />
          <span>Administrasi absensi karyawan</span>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <div className="topbar-title-group">
            <button type="button" className="sidebar-toggle btn btn-light d-md-none" onClick={() => setSidebarOpen((current) => !current)} aria-label="Buka sidebar">
              <Menu size={24} />
            </button>
            <button type="button" className="sidebar-toggle btn btn-light d-none d-md-inline-flex" onClick={() => setSidebarCollapsed((current) => !current)} aria-label={sidebarCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}>
              {sidebarCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
            </button>
            <div>
              <p className="topbar-kicker">Panel Operasional</p>
              <h1 className="topbar-title">Absensi Karyawan</h1>
            </div>
          </div>

          <Link to="/create" className="btn btn-primary d-inline-flex align-items-center gap-2 shadow-sm" onClick={closeSidebar}>
            <Plus size={18} />
            Tambah Absensi
          </Link>
        </header>

        <main className="app-content">
          <div className="content-toolbar">
            <div>
              <div className="breadcrumb-label">Admin</div>
              <div className="breadcrumb-current">{location.pathname === '/' ? 'Data Absensi' : 'Form Absensi'}</div>
            </div>
          </div>

          <div className="content-card">{children}</div>
        </main>

        <footer className="app-footer">
          <span>Panel Absensi Karyawan</span>
          <span>Data tersimpan di browser pengguna</span>
        </footer>
      </div>
    </div>
  );
}
