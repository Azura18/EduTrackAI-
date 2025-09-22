import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LogOut, Calendar, BarChart3, User, QrCode } from 'lucide-react'; // ⬅ added QrCode icon
import { toast } from 'react-hot-toast';
import { Html5QrcodeScanner } from 'html5-qrcode'; // ⬅ import scanner
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import AttendanceTable from '../../components/analytics/AttendanceTable';
import AttendanceChart from '../../components/analytics/AttendanceChart';
import { clearCurrentUser, getCurrentUser, getAttendanceByRoll, getStudentByRoll } from '../../utils/storage';

const StudentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const student = getStudentByRoll(currentUser?.id || '');
  const attendance = getAttendanceByRoll(currentUser?.id || '');

  const [scanning, setScanning] = useState(false);

  const handleLogout = () => {
    clearCurrentUser();
    toast.success('Logged out successfully');
    navigate('/');
  };

  // ✅ Function to start QR scan
  const handleScanQR = () => {
    setScanning(true);

    const scanner = new Html5QrcodeScanner('qr-reader', {
      fps: 10,
      qrbox: 250,
    });

    scanner.render(
      (decodedText) => {
        // ✅ When QR is scanned successfully
        toast.success(`QR Scanned: ${decodedText}`);
        
        // Example: Call your attendance marking logic here
        // saveAttendance(currentUser?.id, "present");

        scanner.clear();
        setScanning(false);
      },
      (errorMessage) => {
        console.log("QR Scan error:", errorMessage);
      }
    );
  };

  const presentCount = attendance.filter(record => record.status === 'present').length;
  const totalDays = attendance.length;
  const attendancePercentage = totalDays > 0 ? Math.round((presentCount / totalDays) * 100) : 0;

  return (
    <Layout title="Student Dashboard">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome, {currentUser?.name}!
            </h1>
            <p className="text-white/80">
              Roll Number: {currentUser?.id} • {student?.branch || 'N/A'}
            </p>
          </div>
          
          <div className="flex gap-3">
            {/* ✅ New Scan QR Button */}
            <Button 
              onClick={handleScanQR}
              variant="primary"
              className="bg-blue-500 text-white hover:bg-blue-600"
            >
              <QrCode className="h-4 w-4" />
              Scan QR
            </Button>

            <Button 
              onClick={handleLogout}
              variant="secondary"
              className="bg-white/20 text-white hover:bg-white/30"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </motion.div>

        {/* ✅ QR Scanner View */}
        {scanning && (
          <div id="qr-reader" className="w-full max-w-md mx-auto mb-6"></div>
        )}

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* existing cards unchanged */}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* existing charts unchanged */}
        </div>

        {/* Attendance Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <AttendanceTable attendance={attendance} />
        </motion.div>
      </div>
    </Layout>
  );
};

export default StudentDashboard;
