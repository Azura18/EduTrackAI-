import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  UserPlus, 
  Users, 
  Camera, 
  BarChart3, 
  UserMinus, 
  UserX, 
  QrCode,
  LogOut,
  Edit3,
  Eye,
  Play,
  Trash2,
  Pencil,
  PlusCircle
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { clearCurrentUser, getCurrentUser } from '../../utils/storage';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    clearCurrentUser();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const menuItems = [
    {
      title: 'Register Student',
      description: 'Add new students with face capture',
      icon: UserPlus,
      path: '/admin/register-student',
      color: 'from-blue-500 to-blue-600',
      action: 'Register',
      actionIcon: PlusCircle
    },
    {
      title: 'Register Teacher',
      description: 'Add new faculty members',
      icon: Users,
      path: '/admin/register-teacher',
      color: 'from-green-500 to-green-600',
      action: 'Register',
      actionIcon: PlusCircle
    },
    {
      title: 'Take Attendance',
      description: 'Face recognition attendance',
      icon: Camera,
      path: '/admin/take-attendance',
      color: 'from-purple-500 to-purple-600',
      action: 'Start',
      actionIcon: Play
    },
    {
      title: 'QR Attendance',
      description: 'Generate QR codes for attendance',
      icon: QrCode,
      path: '/admin/qr-attendance',
      color: 'from-indigo-500 to-indigo-600',
      action: 'Start',
      actionIcon: Play
    },
    {
      title: 'View Analytics',
      description: 'Student attendance analytics',
      icon: BarChart3,
      path: '/admin/analytics',
      color: 'from-orange-500 to-orange-600',
      action: 'View',
      actionIcon: Eye
    },
    {
      title: 'Edit Attendance',
      description: 'Modify attendance records',
      icon: Edit3,
      path: '/admin/edit-attendance',
      color: 'from-teal-500 to-teal-600',
      action: 'Edit',
      actionIcon: Pencil
    },
    {
      title: 'Remove Student',
      description: 'Remove student records',
      icon: UserMinus,
      path: '/admin/remove-student',
      color: 'from-red-500 to-red-600',
      action: 'Remove',
      actionIcon: Trash2
    },
    {
      title: 'Remove Faculty',
      description: 'Remove faculty records',
      icon: UserX,
      path: '/admin/remove-faculty',
      color: 'from-pink-500 to-pink-600',
      action: 'Remove',
      actionIcon: Trash2
    },
    {
      title: "Teacher's Details",
      description: "View all registered teachers with details",
      icon: Users,
      path: '/admin/list-teachers',
      color: 'from-cyan-500 to-cyan-600',
      action: 'View',
      actionIcon: Eye
    },
    {
      title: "Student's List",
      description: "View all registered students with details",
      icon: UserPlus,
      path: '/admin/list-students',
      color: 'from-yellow-500 to-yellow-600',
      action: 'View',
      actionIcon: Eye
    }
  ];

  return (
    <Layout title="Admin Dashboard">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {currentUser?.name}!
            </h1>
            <p className="text-white/80">
              Manage your institution's attendance system
            </p>
          </div>
          
          <Button 
            onClick={handleLogout}
            variant="secondary"
            className="bg-white/20 text-white hover:bg-white/30"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center h-full flex flex-col justify-between hover:shadow-xl transition-all">
                {/* Card Content */}
                <div onClick={() => navigate(item.path)} className="cursor-pointer">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Clear Action Button */}
                <Button
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r ${item.color} text-white font-semibold py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300`}
                >
                  <item.actionIcon className="h-4 w-4" />
                  {item.action}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
