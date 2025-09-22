import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Users, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { getStudents, addAttendanceRecord, getAttendanceByDate } from '../../utils/storage';
import { extractFacialRatios, recognizeStudent } from '../../utils/faceDetection';
import { AttendanceRecord } from '../../types';

const FacultyTakeAttendance: React.FC = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [attendanceResults, setAttendanceResults] = useState<{
    roll: string;
    status: 'present' | 'already_marked' | 'not_recognized';
    name?: string;
  }[]>([]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      
      setStream(mediaStream);
      setIsCameraActive(true);
      toast.success('Camera started successfully!');
    } catch (error) {
      console.error('Error accessing camera:', error);
      toast.error('Could not access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCameraActive(false);
  };

  const captureAndRecognize = async () => {
    if (!videoRef.current || !canvasRef.current || isProcessing) return;

    setIsProcessing(true);
    
    try {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0);
        
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        const capturedRatios = extractFacialRatios(imageData);
        
        const students = getStudents();
        const recognizedRoll = recognizeStudent(capturedRatios, students);
        
        const today = format(new Date(), 'yyyy-MM-dd');
        const currentTime = format(new Date(), 'HH:mm:ss');
        const todaysAttendance = getAttendanceByDate(today);
        
        let result: {
          roll: string;
          status: 'present' | 'already_marked' | 'not_recognized';
          name?: string;
        };

        if (recognizedRoll) {
          const student = students.find(s => s.roll === recognizedRoll);
          const alreadyMarked = todaysAttendance.some(a => a.roll === recognizedRoll && a.status === 'present');
          
          if (alreadyMarked) {
            result = {
              roll: recognizedRoll,
              status: 'already_marked',
              name: student ? `${student.firstName} ${student.lastName}` : undefined
            };
          } else {
            const attendanceRecord: AttendanceRecord = {
              id: uuidv4(),
              roll: recognizedRoll,
              date: today,
              time: currentTime,
              status: 'present',
              source: 'face',
              createdAt: new Date().toISOString()
            };
            
            addAttendanceRecord(attendanceRecord);
            result = {
              roll: recognizedRoll,
              status: 'present',
              name: student ? `${student.firstName} ${student.lastName}` : undefined
            };
          }
        } else {
          result = {
            roll: 'UNKNOWN',
            status: 'not_recognized'
          };
        }
        
        setAttendanceResults(prev => [result, ...prev]);
        
        // Show toast based on result
        switch (result.status) {
          case 'present':
            toast.success(`✓ ${result.roll} - Present`);
            break;
          case 'already_marked':
            toast.error(`${result.roll} - Already Marked Present`);
            break;
          case 'not_recognized':
            toast.error('Face not recognized - Marked Absent');
            break;
        }
      }
    } catch (error) {
      console.error('Recognition error:', error);
      toast.error('Failed to process face recognition');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Layout title="Take Attendance">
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

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Camera Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Camera className="h-6 w-6" />
                Face Recognition
              </h2>
              
              <div className="space-y-6">
                <div className="relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-80 bg-gray-100 rounded-lg object-cover"
                  />
                  
                  {!isCameraActive && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
                      <div className="text-center">
                        <Camera className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                        <p className="text-gray-600">Camera not started</p>
                      </div>
                    </div>
                  )}

                  {isCameraActive && (
                    <div className="absolute inset-0 border-4 border-blue-500/50 rounded-lg pointer-events-none">
                      <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-blue-500"></div>
                      <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-blue-500"></div>
                      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-blue-500"></div>
                      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-blue-500"></div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-4">
                  {!isCameraActive ? (
                    <Button onClick={startCamera} className="flex-1">
                      <Camera className="h-4 w-4" />
                      Start Camera
                    </Button>
                  ) : (
                    <>
                      <Button 
                        onClick={captureAndRecognize} 
                        disabled={isProcessing}
                        loading={isProcessing}
                        className="flex-1"
                      >
                        <Users className="h-4 w-4" />
                        Capture & Recognize
                      </Button>
                      <Button 
                        onClick={stopCamera}
                        variant="secondary"
                      >
                        Stop Camera
                      </Button>
                    </>
                  )}
                </div>
              </div>

              <canvas ref={canvasRef} className="hidden" />
            </Card>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Attendance Results
              </h3>
              
              {attendanceResults.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p className="text-gray-600">No attendance records yet</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Start the camera and capture faces to mark attendance
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {attendanceResults.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-lg border-l-4 ${
                        result.status === 'present' 
                          ? 'bg-green-50 border-green-500' 
                          : result.status === 'already_marked'
                          ? 'bg-yellow-50 border-yellow-500'
                          : 'bg-red-50 border-red-500'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {result.status === 'present' ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                        
                        <div className="flex-1">
                          <div className="font-medium">
                            Roll No: {result.roll}
                          </div>
                          {result.name && (
                            <div className="text-sm text-gray-600">
                              {result.name}
                            </div>
                          )}
                          <div className={`text-sm font-medium ${
                            result.status === 'present' 
                              ? 'text-green-700' 
                              : result.status === 'already_marked'
                              ? 'text-yellow-700'
                              : 'text-red-700'
                          }`}>
                            {result.status === 'present' && 'Present'}
                            {result.status === 'already_marked' && 'Already Marked Present'}
                            {result.status === 'not_recognized' && 'Not Recognized - Absent'}
                          </div>
                        </div>
                        
                        <div className="text-xs text-gray-500">
                          {format(new Date(), 'HH:mm:ss')}
                        </div>
                      </div>
                    </motion.div>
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

export default FacultyTakeAttendance;