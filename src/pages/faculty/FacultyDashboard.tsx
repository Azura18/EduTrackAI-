import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Camera, 
  BarChart3, 
  Edit3,
  LogOut,
  QrCode
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { clearCurrentUser, getCurrentUser } from '../../utils/storage';

const FacultyDashboard: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    clearCurrentUser();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const menuItems = [
    {
      title: 'Take Attendance',
      description: 'Mark attendance using face recognition',
      icon: Camera,
      color: 'from-purple-500 to-purple-600',
      btnColor: 'bg-purple-600 hover:bg-purple-700',
      actions: [
        { label: 'Start Face Scan', path: '/faculty/take-attendance', icon: Camera },
      ]
    },
    {
      title: 'QR Attendance',
      description: 'Generate and scan QR codes for attendance',
      icon: QrCode,
      color: 'from-indigo-500 to-indigo-600',
      btnColor: 'bg-indigo-600 hover:bg-indigo-700',
      actions: [
        { label: 'Generate QR Code', path: '/faculty/qr-attendance', icon: QrCode },
      ]
    },
    {
      title: 'Edit Attendance',
      description: 'Modify existing student attendance records',
      icon: Edit3,
      color: 'from-blue-500 to-blue-600',
      btnColor: 'bg-blue-600 hover:bg-blue-700',
      actions: [
        { label: 'Edit Records', path: '/faculty/edit-attendance', icon: Edit3 },
      ]
    },
    {
      title: 'View Analytics',
      description: 'Check detailed attendance insights',
      icon: BarChart3,
      color: 'from-green-500 to-green-600',
      btnColor: 'bg-green-600 hover:bg-green-700',
      actions: [
        { label: 'View Charts', path: '/faculty/analytics', icon: BarChart3 },
      ]
    }
  ];

  return (
    <Layout title="Faculty Dashboard">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-10"
        >
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome, {currentUser?.name} 👋
            </h1>
            <p className="text-white/70">Faculty ID: {currentUser?.id}</p>
          </div>
          <Button 
            onClick={handleLogout}
            variant="secondary"
            className="bg-white/20 text-white hover:bg-white/30 px-5 py-2 rounded-lg flex gap-2 items-center"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </Button>
        </motion.div>

        {/* Main Grid - 2x2 */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full p-6 flex flex-col justify-between hover:shadow-xl transition">
                {/* Icon + Title */}
                <div className="text-center mb-6">
                  <div className={`w-14 h-14 mx-auto mb-4 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
                
                {/* Small Action Buttons inside with icons */}
                <div className="flex flex-wrap justify-center gap-3">
                  {item.actions.map((action, i) => {
                    const IconComponent = action.icon;
                    return (
                      <button
                        key={i}
                        onClick={() => navigate(action.path)}
                        className={`px-4 py-2 flex items-center gap-2 text-sm rounded-md text-white shadow-md transition ${item.btnColor}`}
                      >
                        <IconComponent className="h-4 w-4" />
                        <span>{action.label}</span>
                      </button>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section (Face Recognition + QR) */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                <Camera className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Face Recognition</h3>
                <p className="text-gray-600 text-sm">Scan and mark attendance using AI</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center">
                <QrCode className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">QR Attendance</h3>
                <p className="text-gray-600 text-sm">Generate or scan QR codes for attendance</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default FacultyDashboard;
