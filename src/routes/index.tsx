import { Routes, Route } from 'react-router-dom';

import AttendanceList from '../pages/AttendanceList';
import AttendanceCreate from '../pages/AttendanceCreate';
import AttendanceEdit from '../pages/AttendanceEdit';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AttendanceList />} />
      <Route path="/create" element={<AttendanceCreate />} />
      <Route path="/edit/:id" element={<AttendanceEdit />} />
    </Routes>
  );
}
