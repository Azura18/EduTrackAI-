import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserMinus, Search, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { getStudents, removeStudent, getStudentByRoll } from '../../utils/storage';
import { Student } from '../../types';

const RemoveStudent: React.FC = () => {
  const navigate = useNavigate();
  const [searchRoll, setSearchRoll] = useState('');
  const [foundStudent, setFoundStudent] = useState<Student | null>(null);
  const [allStudents] = useState(getStudents());

  const handleSearch = () => {
    if (!searchRoll.trim()) {
      toast.error('Please enter a roll number');
      return;
    }

    const student = getStudentByRoll(searchRoll.trim());
    if (student) {
      setFoundStudent(student);
    } else {
      setFoundStudent(null);
      toast.error('Student not found');
    }
  };

  const handleRemove = () => {
    if (!foundStudent) return;

    const success = removeStudent(foundStudent.roll);
    if (success) {
      toast.success(`Student ${foundStudent.roll} removed successfully`);
      setFoundStudent(null);
      setSearchRoll('');
    } else {
      toast.error('Failed to remove student');
    }
  };

  return (
    <Layout title="Remove Student">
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
                <UserMinus className="h-6 w-6" />
                Remove Student
              </h2>
              
              <div className="space-y-4">
                <Input
                  label="Roll Number"
                  value={searchRoll}
                  onChange={setSearchRoll}
                  placeholder="Enter roll number to search"
                />
                
                <Button onClick={handleSearch} className="w-full">
                  <Search className="h-4 w-4" />
                  Search Student
                </Button>
              </div>

              {foundStudent && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg"
                >
                  <h3 className="font-semibold text-red-800 mb-3">Student Found</h3>
                  <div className="space-y-2 text-sm">
                    <p><strong>Name:</strong> {foundStudent.firstName} {foundStudent.lastName}</p>
                    <p><strong>Roll:</strong> {foundStudent.roll}</p>
                    <p><strong>Branch:</strong> {foundStudent.branch}</p>
                    <p><strong>Mobile:</strong> {foundStudent.studentMobile}</p>
                  </div>
                  
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-yellow-800 text-sm">
                      <strong>Warning:</strong> This action cannot be undone. The student will be permanently removed from the system.
                    </p>
                  </div>
                  
                  <Button 
                    onClick={handleRemove}
                    variant="danger"
                    className="w-full mt-4"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove Student
                  </Button>
                </motion.div>
              )}
            </Card>
          </motion.div>

          {/* All Students List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                All Students ({allStudents.length})
              </h3>
              
              {allStudents.length === 0 ? (
                <div className="text-center py-8">
                  <UserMinus className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-600">No students registered</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {allStudents.map((student) => (
                    <div
                      key={student.roll}
                      className="p-3 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium">{student.firstName} {student.lastName}</div>
                          <div className="text-sm text-gray-600">
                            {student.roll} • {student.branch}
                          </div>
                        </div>
                        <Button
                          onClick={() => {
                            setSearchRoll(student.roll);
                            setFoundStudent(student);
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

export default RemoveStudent;