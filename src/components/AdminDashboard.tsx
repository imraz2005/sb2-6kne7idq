import { useState, useEffect } from 'react';
import QRCode from 'react-qr-code';
import { LogOut, Download } from 'lucide-react';

interface AttendanceRecord {
  studentName: string;
  studentId: string;
  date: string;
  time: string;
  timestamp: number;
}

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [qrValue, setQrValue] = useState('');
  const [countdown, setCountdown] = useState(10);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);

  useEffect(() => {
    const loadAttendance = () => {
      const stored = localStorage.getItem('attendance');
      if (stored) {
        setAttendanceRecords(JSON.parse(stored));
      }
    };

    loadAttendance();

    const interval = setInterval(loadAttendance, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const generateQR = () => {
      const timestamp = Math.floor(Date.now() / 1000);
      setQrValue(`ATTENDANCE-${timestamp}`);
      setCountdown(10);
    };

    generateQR();
    const interval = setInterval(generateQR, 10000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 10));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const exportToCSV = () => {
    const headers = ['Student Name', 'Student ID', 'Date', 'Time'];
    const rows = attendanceRecords.map((record) => [
      record.studentName,
      record.studentId,
      record.date,
      record.time,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendance-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">QR Code Generator</h2>
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-lg border-4 border-gray-200">
                <QRCode value={qrValue} size={200} />
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600 mb-2">Refreshing in</p>
                <div className="text-4xl font-bold text-blue-600">{countdown}s</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Statistics</h2>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total Attendance</p>
                <p className="text-3xl font-bold text-blue-600">{attendanceRecords.length}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Today's Attendance</p>
                <p className="text-3xl font-bold text-green-600">
                  {attendanceRecords.filter((r) => r.date === new Date().toLocaleDateString()).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Attendance Records</h2>
            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              <Download className="w-5 h-5" />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Student Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Student ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-gray-500">
                      No attendance records yet
                    </td>
                  </tr>
                ) : (
                  attendanceRecords
                    .sort((a, b) => b.timestamp - a.timestamp)
                    .map((record, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">{record.studentName}</td>
                        <td className="py-3 px-4">{record.studentId}</td>
                        <td className="py-3 px-4">{record.date}</td>
                        <td className="py-3 px-4">{record.time}</td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
