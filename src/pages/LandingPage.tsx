import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UserCheck, GraduationCap, Shield, Camera, QrCode, BarChart3 } from 'lucide-react';
import Layout from '../components/common/Layout';
import Card from '../components/common/Card';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: 'Admin Login',
      description: 'Manage students, faculty, and attendance system',
      icon: Shield,
      path: '/admin/login',
      color: 'from-blue-400 via-blue-500 to-blue-600'
    },
    {
      title: 'Faculty Login',
      description: 'Take attendance and view student analytics',
      icon: UserCheck,
      path: '/faculty/login',
      color: 'from-green-400 via-green-500 to-green-600'
    },
    {
      title: 'Student Login',
      description: 'View your attendance records and analytics',
      icon: GraduationCap,
      path: '/student/login',
      color: 'from-purple-400 via-purple-500 to-purple-600'
    }
  ];

  const features = [
    {
      title: 'Face Recognition',
      description: 'Seamlessly mark attendance using AI-powered face detection.',
      icon: Camera,
      color: 'from-indigo-400 via-indigo-500 to-indigo-600'
    },
    {
      title: 'QR Scanner',
      description: 'Quick and secure QR code-based attendance check-in.',
      icon: QrCode,
      color: 'from-pink-400 via-pink-500 to-pink-600'
    },
    {
      title: 'Analytics & Reports',
      description: 'Track trends and generate real-time attendance reports.',
      icon: BarChart3,
      color: 'from-teal-400 via-teal-500 to-teal-600'
    }
  ];

  const gradientAnimation: React.CSSProperties = {
    background: 'linear-gradient(-45deg, #3b82f6, #2563eb, #1d4ed8, #3b82f6)',
    backgroundSize: '400% 400%',
    animation: 'gradientBG 15s ease infinite'
  };

  return (
    <Layout showHeader={false}>
      <div style={gradientAnimation} className="min-h-screen flex items-center justify-center">
        <style>
          {`
            @keyframes gradientBG {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
          `}
        </style>

        <div className="max-w-5xl mx-auto text-center px-4">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              EduTrack
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4">
              AI & QR Powered Smart Attendance System
            </p>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Revolutionize attendance management with face recognition technology, 
              QR code scanning, and real-time analytics
            </p>
          </motion.div>

          {/* Login Role Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role, index) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card
                  onClick={() => navigate(role.path)}
                  className="cursor-pointer text-center h-full p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${role.color} flex items-center justify-center`}>
                      <role.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {role.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {role.description}
                    </p>
                  </div>

                  {/* 🔹 Stylish Modern Login Button */}
                  <div className="mt-6">
                    <button
                      onClick={() => navigate(role.path)}
                      className={`px-5 py-2 text-sm font-semibold text-white rounded-full shadow-md bg-gradient-to-r ${role.color} hover:scale-110 transition-transform duration-300 relative overflow-hidden`}
                    >
                      <span className="relative z-10">Login Now →</span>
                      <span className="absolute inset-0 bg-white/20 blur-sm animate-pulse"></span>
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-20"
          >
            <h2 className="text-3xl font-bold text-white mb-8">Key Features</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`p-6 rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-lg w-72 cursor-pointer hover:scale-105 transition-transform duration-300`}
                >
                  <div className="flex items-center justify-center mb-4">
                    <feature.icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm opacity-90">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Footer Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="mt-16 text-center"
          >
            <p className="text-white/70 text-sm">
              Secure • Accurate • Real-time • GPS Enabled
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default LandingPage;
