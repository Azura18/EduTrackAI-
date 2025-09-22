import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit3, Save, Calendar } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { getAttendance, getAttendanceByDate, updateAttendanceRecord, getStudentByRoll } from '../../utils/storage';
import { AttendanceRecord } from '../../types';

const FacultyEditAttendance: React.FC = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  const loadAttendance = () => {
    const records = getAttendanceByDate(selectedDate);
    setAttendanceRecords(records);
    setHasChanges(false);
  };

  const toggleAttendance = (recordId: string, currentStatus: 'present' | 'absent') => {
    const newStatus = currentStatus === 'present' ? 'absent' : 'present';
    
    setAttendanceRecords(prev => 
      prev.map(record => 
        record.id === recordId 
          ? { ...record, status: newStatus }
          : record
      )
    );
    setHasChanges(true);
  };

  const saveChanges = () => {
    let successCount = 0;
    
    attendanceRecords.forEach(record => {
      const success = updateAttendanceRecord(record.id, record.status);
      if (success) successCount++;
    });

    if (successCount > 0) {
      toast.success(`Updated ${successCount} attendance records`);
      setHasChanges(false);
    } else {
      toast.error('Failed to update attendance records');
    }
  };

  return (
    <Layout title="Edit Attendance">
      <div className="max-w-4xl mx-auto">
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

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Edit3 className="h-6 w-6" />
              Edit Attendance
            </h2>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-end">
                <Input
                  label="Select Date"
                  type="date"
                  value={selectedDate}
                  onChange={setSelectedDate}
                  className="flex-1"
                />
                <Button onClick={loadAttendance}>
                  <Calendar className="h-4 w-4" />
                  Load Attendance
                </Button>
              </div>

              {attendanceRecords.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-600">No attendance records found for this date</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Select a date and click "Load Attendance" to view records
                  </p>
                </div>
              ) : (
                <>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-4">
                      Attendance for {format(new Date(selectedDate), 'MMMM dd, yyyy')} 
                      ({attendanceRecords.length} records)
                    </h3>
                    
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {attendanceRecords.map((record) => {
                        const student = getStudentByRoll(record.roll);
                        return (
                          <div
                            key={record.id}
                            className="flex items-center justify-between p-3 bg-white rounded-lg border"
                          >
                            <div className="flex-1">
                              <div className="font-medium">
                                Roll: {record.roll}
                              </div>
                              {student && (
                                <div className="text-sm text-gray-600">
                                  {student.firstName} {student.lastName} • {student.branch}
                                </div>
                              )}
                              <div className="text-xs text-gray-500">
                                Time: {record.time} • Source: {record.source}
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                                record.status === 'present' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {record.status}
                              </span>
                              
                              <Button
                                onClick={() => toggleAttendance(record.id, record.status)}
                                size="sm"
                                variant={record.status === 'present' ? 'danger' : 'primary'}
                              >
                                Mark {record.status === 'present' ? 'Absent' : 'Present'}
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {hasChanges && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-end gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200"
                    >
                      <p className="text-blue-800 flex-1">
                        You have unsaved changes. Click "Save Changes" to apply them.
                      </p>
                      <Button onClick={saveChanges}>
                        <Save className="h-4 w-4" />
                        Save Changes
                      </Button>
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default FacultyEditAttendance;