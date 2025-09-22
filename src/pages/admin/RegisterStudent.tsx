import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Save } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Button from '../../components/common/Button';
import CameraCapture from '../../components/camera/CameraCapture';
import { addStudent, getStudentByRoll } from '../../utils/storage';
import { extractFacialRatios } from '../../utils/faceDetection';
import { Student } from '../../types';

const RegisterStudent: React.FC = () => {
  const navigate = useNavigate();
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string>('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    roll: '',
    dateOfBirth: '',
    parentName: '',
    address: '',
    parentMobile: '',
    studentMobile: '',
    branch: '',
    email:   ''
  });

  const branchOptions = [
    { value: 'CSE', label: 'Computer Science & Engineering' },
    { value: 'ECE', label: 'Electronics & Communication Engineering' },
    { value: 'Mechanical', label: 'Mechanical Engineering' },
    { value: 'Civil', label: 'Civil Engineering' },
    { value: 'EEE', label: 'Electrical & Electronics Engineering' },
    { value: 'CSD', label: 'Computer Science & Design' },
    { value: 'AIML', label: 'Artificial Intelligence & Machine Learning' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCameraCapture = (imageData: string) => {
    setCapturedImage(imageData);
    setShowCamera(false);
    toast.success('Face captured successfully!');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if student already exists
    if (getStudentByRoll(formData.roll)) {
      toast.error('Student with this roll number already exists');
      return;
    }

    if (!capturedImage) {
      toast.error('Please capture face image');
      return;
    }

    try {
      const facialRatios = extractFacialRatios(capturedImage);
      
      const student: Student = {
        ...formData,
        age: parseInt(formData.age),
        faceImageBase64: capturedImage,
        facialRatios,
        createdAt: new Date().toISOString()
      };

      addStudent(student);
      toast.success('Student registered successfully!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error('Failed to register student');
      console.error('Registration error:', error);
    }
  };

  return (
    <Layout title="Register Student">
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
              Register New Student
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
              
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Age"
                  type="number"
                  value={formData.age}
                  onChange={(value) => handleInputChange('age', value)}
                  placeholder="Enter age"
                  required
                />
                <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(value) => handleInputChange('email', value)}
                placeholder="Enter email address"
                required
              />
                
                <Input
                  label="Roll Number"
                  value={formData.roll}
                  onChange={(value) => handleInputChange('roll', value)}
                  placeholder="Enter roll number"
                  required
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Date of Birth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(value) => handleInputChange('dateOfBirth', value)}
                  required
                />
                
                <Select
                  label="Branch"
                  value={formData.branch}
                  onChange={(value) => handleInputChange('branch', value)}
                  options={branchOptions}
                  placeholder="Select branch"
                  required
                />
              </div>
              
              <Input
                label="Parent/Guardian Name"
                value={formData.parentName}
                onChange={(value) => handleInputChange('parentName', value)}
                placeholder="Enter parent/guardian name"
                required
              />
              
              <Input
                label="Address"
                value={formData.address}
                onChange={(value) => handleInputChange('address', value)}
                placeholder="Enter address"
                required
              />
              
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Parent Mobile"
                  type="tel"
                  value={formData.parentMobile}
                  onChange={(value) => handleInputChange('parentMobile', value)}
                  placeholder="Enter parent mobile"
                  maxLength={10}
                  required
                />
                
                <Input
                  label="Student Mobile"
                  type="tel"
                  value={formData.studentMobile}
                  onChange={(value) => handleInputChange('studentMobile', value)}
                  placeholder="Enter student mobile"
                  maxLength={10}
                  required
                />
              </div>
              
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">
                  Face Image <span className="text-red-500">*</span>
                </label>
                
                {capturedImage ? (
                  <div className="flex items-center gap-4">
                    <img 
                      src={capturedImage} 
                      alt="Captured face" 
                      className="w-24 h-24 rounded-lg object-cover border-2 border-green-500"
                    />
                    <div>
                      <p className="text-green-600 font-medium">Face captured successfully!</p>
                      <Button 
                        onClick={() => setShowCamera(true)}
                        variant="secondary"
                        size="sm"
                      >
                        Retake Photo
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button 
                    onClick={() => setShowCamera(true)}
                    type="button"
                    variant="secondary"
                  >
                    <Camera className="h-4 w-4" />
                    Capture Face
                  </Button>
                )}
              </div>
              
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
                  Register Student
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>

        <CameraCapture
          isOpen={showCamera}
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      </div>
    </Layout>
  );
};  

export default RegisterStudent;
