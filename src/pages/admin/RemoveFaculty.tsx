import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserX, Search, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { getTeachers, removeTeacher, getTeacherById } from '../../utils/storage';
import { Teacher } from '../../types';

const RemoveFaculty: React.FC = () => {
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState('');
  const [foundTeacher, setFoundTeacher] = useState<Teacher | null>(null);
  const [allTeachers] = useState(getTeachers());

  const handleSearch = () => {
    if (!searchId.trim()) {
      toast.error('Please enter a teacher ID');
      return;
    }

    const teacher = getTeacherById(searchId.trim());
    if (teacher) {
      setFoundTeacher(teacher);
    } else {
      setFoundTeacher(null);
      toast.error('Teacher not found');
    }
  };

  const handleRemove = () => {
    if (!foundTeacher) return;

    const success = removeTeacher(foundTeacher.teacherId);
    if (success) {
      toast.success(`Teacher ${foundTeacher.teacherId} removed successfully`);
      setFoundTeacher(null);
      setSearchId('');
    } else {
      toast.error('Failed to remove teacher');
    }
  };

  return (
    <Layout title="Remove Faculty">
      <div className="max-w-4xl mx-auto">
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

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Search Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <UserX className="h-6 w-6" />
                Remove Faculty
              </h2>
              
              <div className="space-y-4">
                <Input
                  label="Teacher ID"
                  value={searchId}
                  onChange={setSearchId}
                  placeholder="Enter teacher ID to search"
                />
                
                <Button onClick={handleSearch} className="w-full">
                  <Search className="h-4 w-4" />
                  Search Teacher
                </Button>
              </div>

              {foundTeacher && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg"
                >
                  <h3 className="font-semibold text-red-800 mb-3">Teacher Found</h3>
                  <div className="space-y-2 text-sm">
                    <p><strong>Name:</strong> {foundTeacher.firstName} {foundTeacher.lastName}</p>
                    <p><strong>ID:</strong> {foundTeacher.teacherId}</p>
                    <p><strong>Email:</strong> {foundTeacher.email}</p>
                    <p><strong>Contact:</strong> {foundTeacher.contact}</p>
                    <p><strong>Experience:</strong> {foundTeacher.experience} years</p>
                  </div>
                  
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-yellow-800 text-sm">
                      <strong>Warning:</strong> This action cannot be undone. The teacher will be permanently removed from the system.
                    </p>
                  </div>
                  
                  <Button 
                    onClick={handleRemove}
                    variant="danger"
                    className="w-full mt-4"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove Teacher
                  </Button>
                </motion.div>
              )}
            </Card>
          </motion.div>

          {/* All Teachers List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                All Faculty ({allTeachers.length})
              </h3>
              
              {allTeachers.length === 0 ? (
                <div className="text-center py-8">
                  <UserX className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-600">No teachers registered</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {allTeachers.map((teacher) => (
                    <div
                      key={teacher.teacherId}
                      className="p-3 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium">{teacher.firstName} {teacher.lastName}</div>
                          <div className="text-sm text-gray-600">
                            {teacher.teacherId} • {teacher.experience} years exp
                          </div>
                        </div>
                        <Button
                          onClick={() => {
                            setSearchId(teacher.teacherId);
                            setFoundTeacher(teacher);
                          }}
                          size="sm"
                          variant="secondary"
                        >
                          Select
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default RemoveFaculty;