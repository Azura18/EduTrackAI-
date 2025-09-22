import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { setCurrentUser } from '../../utils/storage';

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple admin authentication (in real app, this would be secure)
    if (formData.username === 'admin' && formData.password === 'admin123') {
      setCurrentUser({
        id: 'admin',
        role: 'admin',
        name: 'Admin User'
      });
      
      toast.success('Login successful!');
      navigate('/admin/dashboard');
    } else {
      toast.error('Invalid credentials');
    }
  };

  return (
    <Layout title="Admin Login">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Button
            onClick={() => navigate('/')}
            variant="secondary"
            className="mb-4 bg-white/20 text-white hover:bg-white/30"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </motion.div>

        {/* Role Switch Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center gap-4 mb-6"
        >
          <Button
            onClick={() => navigate('/admin/login')}
            className="px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Admin
          </Button>
          <Button
            onClick={() => navigate('/faculty/login')}
            className="px-4 py-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
          >
            Faculty
          </Button>
          <Button
            onClick={() => navigate('/student/login')}
            className="px-4 py-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition"
          >
            Student
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Shield className="h-8 w-8 text-white" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Admin Login
            </h2>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Username"
                value={formData.username}
                onChange={(value) => setFormData(prev => ({ ...prev, username: value }))}
                placeholder="Enter username"
                required
              />
              
              <Input
                label="Password"
                type="password"
                value={formData.password}
                onChange={(value) => setFormData(prev => ({ ...prev, password: value }))}
                placeholder="Enter password"
                required
              />
              
              <Button type="submit" className="w-full" size="lg">
                Login
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default AdminLogin;
