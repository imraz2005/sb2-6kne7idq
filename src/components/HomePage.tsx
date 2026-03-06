import { CircleUser as UserCircle, Shield } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">QR Attendance</h1>
          <p className="text-gray-600">Simple and secure attendance tracking</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => onNavigate('admin-login')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg shadow-lg transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Shield className="w-6 h-6" />
            <span>Admin Login</span>
          </button>

          <button
            onClick={() => onNavigate('student-login')}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-lg shadow-lg transition-all duration-200 flex items-center justify-center gap-3"
          >
            <UserCircle className="w-6 h-6" />
            <span>Student Login</span>
          </button>
        </div>
      </div>
    </div>
  );
}
