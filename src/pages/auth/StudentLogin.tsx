import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { setCurrentUser, getStudentByRoll } from '../../utils/storage';

const StudentLogin: React.FC = () => {
  const navigate = useNavigate();
  const [rollNumber, setRollNumber] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const student = getStudentByRoll(rollNumber);
    
    if (student) {
      setCurrentUser({
        id: student.roll,
        role: 'student',
        name: `${student.firstName} ${student.lastName}`
      });
      
      toast.success('Login successful!');
      navigate('/student/dashboard');
    } else {
      toast.error('Student not found. Please check your roll number.');
    }
  };

  return (
    <Layout title="Student Login">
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
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Student Login
            </h2>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Roll Number"
                value={rollNumber}
                onChange={setRollNumber}
                placeholder="Enter your roll number"
                required
              />
              
              <Button type="submit" className="w-full" size="lg">
                Login
              </Button>
            </form>
            
            <div className="mt-6 text-sm text-gray-600">
              <p>Use your roll number to access your attendance records</p>
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default StudentLogin;