import { useState } from 'react';
import HomePage from './components/HomePage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import StudentScanner from './components/StudentScanner';

type Page = 'home' | 'admin-login' | 'admin-dashboard' | 'student-login';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleAdminLogin = () => {
    setCurrentPage('admin-dashboard');
  };

  const handleLogout = () => {
    setCurrentPage('home');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  return (
    <>
      {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
      {currentPage === 'admin-login' && (
        <AdminLogin onNavigate={handleNavigate} onLogin={handleAdminLogin} />
      )}
      {currentPage === 'admin-dashboard' && <AdminDashboard onLogout={handleLogout} />}
      {currentPage === 'student-login' && <StudentScanner onNavigate={handleNavigate} />}
    </>
  );
}

export default App;
