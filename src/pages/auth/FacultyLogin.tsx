import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UserCheck, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { setCurrentUser, getTeacherById } from '../../utils/storage';

const FacultyLogin: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    teacherId: '',
    password: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const teacher = getTeacherById(formData.teacherId);
    
    if (teacher && teacher.password === formData.password) {
      setCurrentUser({
        id: teacher.teacherId,
        role: 'faculty',
        name: `${teacher.firstName} ${teacher.lastName}`
      });
      
      toast.success('Login successful!');
      navigate('/faculty/dashboard');
    } else {
      toast.error('Invalid teacher ID or password');
    }
  };

  return (
    <Layout title="Faculty Login">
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

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
              <UserCheck className="h-8 w-8 text-white" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Faculty Login
            </h2>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Teacher ID"
                value={formData.teacherId}
                onChange={(value) => setFormData(prev => ({ ...prev, teacherId: value }))}
                placeholder="Enter teacher ID"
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
            
            <div className="mt-6 text-sm text-gray-600">
              <p>Register faculty from Admin panel to get login credentials</p>
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default FacultyLogin;