import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, Search, Users } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import AttendanceChart from '../../components/analytics/AttendanceChart';
import AttendanceTable from '../../components/analytics/AttendanceTable';
import { getStudentByRoll, getAttendanceByRoll, getAttendance, getStudents } from '../../utils/storage';
import { Student } from '../../types';

const FacultyAnalytics: React.FC = () => {
  const navigate = useNavigate();
  const [searchRoll, setSearchRoll] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentAttendance, setStudentAttendance] = useState<any[]>([]);
  const [showOverallStats, setShowOverallStats] = useState(true);

  const allStudents = getStudents();
  const allAttendance = getAttendance();

  const handleSearch = () => {
    if (!searchRoll.trim()) {
      toast.error('Please enter a roll number');
      return;
    }

    const student = getStudentByRoll(searchRoll.trim());
    if (student) {
      const attendance = getAttendanceByRoll(student.roll);
      setSelectedStudent(student);
      setStudentAttendance(attendance);
      setShowOverallStats(false);
    } else {
      toast.error('Student not found');
      setSelectedStudent(null);
      setStudentAttendance([]);
    }
  };

  const showOverallAnalytics = () => {
    setShowOverallStats(true);
    setSelectedStudent(null);
    setStudentAttendance([]);
    setSearchRoll('');
  };

  const presentCount = studentAttendance.filter(record => record.status === 'present').length;
  const totalDays = studentAttendance.length;
  const attendancePercentage = totalDays > 0 ? Math.round((presentCount / totalDays) * 100) : 0;

  const overallPresentCount = allAttendance.filter(record => record.status === 'present').length;
  const overallTotalRecords = allAttendance.length;
  const overallPercentage = overallTotalRecords > 0 ? Math.round((overallPresentCount / overallTotalRecords) * 100) : 0;

  return (
    <Layout title="Analytics">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Button
            onClick={() => navigate('/faculty/dashboard')}
            variant="secondary"
            className="mb-4 bg-white/20 text-white hover:bg-white/30"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <BarChart3 className="h-6 w-6" />
              Attendance Analytics
            </h2>
            
            <div className="flex gap-4 items-end mb-4">
              <Input
                label="Search by Roll Number"
                value={searchRoll}
                onChange={setSearchRoll}
                placeholder="Enter roll number"
                className="flex-1"
              />
              <Button onClick={handleSearch}>
                <Search className="h-4 w-4" />
                Search
              </Button>
              <Button onClick={showOverallAnalytics} variant="secondary">
                <Users className="h-4 w-4" />
                Overall Stats
              </Button>
            </div>

            {selectedStudent && (
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-2">Student Information</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p><strong>Name:</strong> {selectedStudent.firstName} {selectedStudent.lastName}</p>
                    <p><strong>Roll:</strong> {selectedStudent.roll}</p>
                    <p><strong>Branch:</strong> {selectedStudent.branch}</p>
                  </div>
                  <div>
                    <p><strong>Total Classes:</strong> {totalDays}</p>
                    <p><strong>Present:</strong> {presentCount}</p>
                    <p><strong>Attendance:</strong> {attendancePercentage}%</p>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </motion.div>

        {showOverallStats ? (
          <>
            {/* Overall Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="text-center">
                  <Users className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                  <h3 className="text-2xl font-bold text-gray-800">{allStudents.length}</h3>
                  <p className="text-gray-600">Total Students</p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="text-center">
                  <BarChart3 className="h-8 w-8 text-green-500 mx-auto mb-3" />
                  <h3 className="text-2xl font-bold text-gray-800">{overallTotalRecords}</h3>
                  <p className="text-gray-600">Total Records</p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="text-center">
                  <div className="h-8 w-8 bg-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <span className="text-white font-bold">P</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">{overallPresentCount}</h3>
                  <p className="text-gray-600">Present Records</p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="text-center">
                  <div className="h-8 w-8 bg-orange-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <span className="text-white font-bold">%</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">{overallPercentage}%</h3>
                  <p className="text-gray-600">Overall Rate</p>
                </Card>
              </motion.div>
            </div>

            {/* Overall Charts */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <AttendanceChart attendance={allAttendance} type="weekly" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <AttendanceChart attendance={allAttendance} type="monthly" />
              </motion.div>
            </div>

            {/* Overall Attendance Table */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <AttendanceTable attendance={allAttendance.slice(0, 50)} showStudentInfo={true} />
            </motion.div>
          </>
        ) : (
          selectedStudent && (
            <>
              {/* Student Stats Cards */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="text-center">
                    <div className="h-8 w-8 bg-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <span className="text-white font-bold">T</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{totalDays}</h3>
                    <p className="text-gray-600">Total Classes</p>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="text-center">
                    <div className="h-8 w-8 bg-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <span className="text-white font-bold">P</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{presentCount}</h3>
                    <p className="text-gray-600">Present</p>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card className="text-center">
                    <div className="h-8 w-8 bg-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <span className="text-white font-bold">%</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{attendancePercentage}%</h3>
                    <p className="text-gray-600">Attendance Rate</p>
                  </Card>
                </motion.div>
              </div>

              {/* Student Charts */}
              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <AttendanceChart attendance={studentAttendance} type="weekly" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <AttendanceChart attendance={studentAttendance} type="monthly" />
                </motion.div>
              </div>

              {/* Student Attendance Table */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <AttendanceTable attendance={studentAttendance} />
              </motion.div>
            </>
          )
        )}
      </div>
    </Layout>
  );
};

export default FacultyAnalytics;