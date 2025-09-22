import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Copy } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { addTeacher } from '../../utils/storage';
import { Teacher } from '../../types';

const RegisterTeacher: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    contact: '',
    experience: '',
    email: ''
  });
  const [generatedCredentials, setGeneratedCredentials] = useState<{
    teacherId: string;
    password: string;
  } | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateCredentials = () => {
    const teacherId = `TCH${Date.now().toString().slice(-6)}`;
    const password = Math.random().toString(36).slice(-8);
    return { teacherId, password };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const credentials = generateCredentials();
      
      const teacher: Teacher = {
        ...formData,
        teacherId: credentials.teacherId,
        password: credentials.password,
        experience: parseInt(formData.experience),
        createdAt: new Date().toISOString()
      };

      addTeacher(teacher);
      setGeneratedCredentials(credentials);
      toast.success('Teacher registered successfully!');
    } catch (error) {
      toast.error('Failed to register teacher');
      console.error('Registration error:', error);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  if (generatedCredentials) {
    return (
      <Layout title="Teacher Registered">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                <Save className="h-8 w-8 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Teacher Registered Successfully!
              </h2>
              
              <div className="space-y-4 text-left">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teacher ID
                  </label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-white p-2 rounded border">
                      {generatedCredentials.teacherId}
                    </code>
                    <Button
                      onClick={() => copyToClipboard(generatedCredentials.teacherId)}
                      size="sm"
                      variant="secondary"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-white p-2 rounded border">
                      {generatedCredentials.password}
                    </code>
                    <Button
                      onClick={() => copyToClipboard(generatedCredentials.password)}
                      size="sm"
                      variant="secondary"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg text-left">
                <p className="text-sm text-yellow-800">
                  <strong>Important:</strong> Please share these credentials with the teacher. 
                  They will need both the Teacher ID and password to log in.
                </p>
              </div>
              
              <div className="flex gap-4 mt-6">
                <Button 
                  onClick={() => {
                    setGeneratedCredentials(null);
                    setFormData({
                      firstName: '',
                      lastName: '',
                      address: '',
                      contact: '',
                      experience: '',
                      email: ''
                    });
                  }}
                  variant="secondary"
                  className="flex-1"
                >
                  Register Another
                </Button>
                <Button 
                  onClick={() => navigate('/admin/dashboard')}
                  className="flex-1"
                >
                  Back to Dashboard
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Register Teacher">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Button
            onClick={() => navigate('/admin/dashboard')}
            variant="secondary"
            className="mb-4 bg-white/20 text-white hover:bg-white/30"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Register New Teacher
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  value={formData.firstName}
                  onChange={(value) => handleInputChange('firstName', value)}
                  placeholder="Enter first name"
                  required
                />
                
                <Input
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(value) => handleInputChange('lastName', value)}
                  placeholder="Enter last name"
                  required
                />
              </div>
              
              <Input
                label="Address"
                value={formData.address}
                onChange={(value) => handleInputChange('address', value)}
                placeholder="Enter address"
                required
              />
              
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Contact Number"
                  type="tel"
                  value={formData.contact}
                  onChange={(value) => handleInputChange('contact', value)}
                  placeholder="Enter contact number"
                  maxLength={10}
                  required
                />
                
                <Input
                  label="Experience (years)"
                  type="number"
                  value={formData.experience}
                  onChange={(value) => handleInputChange('experience', value)}
                  placeholder="Enter years of experience"
                  required
                />
              </div>
              
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(value) => handleInputChange('email', value)}
                placeholder="Enter email address"
                required
              />
              
              <div className="flex gap-4">
                <Button 
                  type="button" 
                  variant="secondary" 
                  onClick={() => navigate('/admin/dashboard')}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  <Save className="h-4 w-4" />
                  Register Teacher
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default RegisterTeacher;