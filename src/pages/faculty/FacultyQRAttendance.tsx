import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, QrCode, MapPin, Clock } from 'lucide-react';
import { toast } from 'react-hot-toast';
import QRCode from 'qrcode';
import Layout from '../../components/common/Layout';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { getCurrentLocation } from '../../utils/geolocation';

const FacultyQRAttendance: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    className: '',
    subject: '',
    oneTimePad: ''
  });
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateOneTimePad = () => {
    const pad = Math.random().toString(36).substring(2, 10).toUpperCase();
    setFormData(prev => ({ ...prev, oneTimePad: pad }));
  };

  const getCurrentLocationData = async () => {
    try {
      const location = await getCurrentLocation();
      setCurrentLocation({ lat: location.latitude, lng: location.longitude });
      toast.success('Location captured successfully!');
    } catch (error) {
      toast.error('Failed to get location. Please enable location services.');
    }
  };

  const generateQRCode = async () => {
    if (!formData.className || !formData.subject || !formData.oneTimePad) {
      toast.error('Please fill all required fields');
      return;
    }

    if (!currentLocation) {
      toast.error('Please capture location first');
      return;
    }

    setIsGenerating(true);

    try {
      const qrData = {
        date: formData.date,
        time: formData.time,
        class: formData.className,
        subject: formData.subject,
        pad: formData.oneTimePad,
        location: currentLocation,
        timestamp: Date.now()
      };

      const qrString = JSON.stringify(qrData);
      const qrUrl = await QRCode.toDataURL(qrString, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });

      setQrCodeUrl(qrUrl);
      toast.success('QR Code generated successfully!');
    } catch (error) {
      toast.error('Failed to generate QR code');
      console.error('QR generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadQRCode = () => {
    if (!qrCodeUrl) return;

    const link = document.createElement('a');
    link.download = `attendance-qr-${formData.date}-${formData.className}.png`;
    link.href = qrCodeUrl;
    link.click();
  };

  return (
    <Layout title="QR Attendance">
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

        <div className="grid lg:grid-cols-2 gap-8">
          {/* QR Generation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <QrCode className="h-6 w-6" />
                Generate QR Code
              </h2>
              
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Date"
                    type="date"
                    value={formData.date}
                    onChange={(value) => handleInputChange('date', value)}
                    required
                  />
                  
                  <Input
                    label="Time"
                    type="time"
                    value={formData.time}
                    onChange={(value) => handleInputChange('time', value)}
                    required
                  />
                </div>
                
                <Input
                  label="Class Name"
                  value={formData.className}
                  onChange={(value) => handleInputChange('className', value)}
                  placeholder="e.g., CSE-A, ECE-B"
                  required
                />
                
                <Input
                  label="Subject"
                  value={formData.subject}
                  onChange={(value) => handleInputChange('subject', value)}
                  placeholder="e.g., Data Structures, Digital Electronics"
                  required
                />
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    One-Time Pad <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <Input
                      value={formData.oneTimePad}
                      onChange={(value) => handleInputChange('oneTimePad', value)}
                      placeholder="Security code"
                      className="flex-1"
                    />
                    <Button onClick={generateOneTimePad} variant="secondary">
                      Generate
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Location <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-2">
                    {currentLocation ? (
                      <div className="flex-1 p-2 bg-green-50 border border-green-200 rounded text-sm">
                        <MapPin className="h-4 w-4 inline mr-1 text-green-600" />
                        Location captured: {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                      </div>
                    ) : (
                      <div className="flex-1 p-2 bg-gray-50 border border-gray-200 rounded text-sm text-gray-600">
                        Location not captured
                      </div>
                    )}
                    <Button onClick={getCurrentLocationData} variant="secondary">
                      <MapPin className="h-4 w-4" />
                      Get Location
                    </Button>
                  </div>
                </div>
                
                <Button 
                  onClick={generateQRCode} 
                  className="w-full"
                  loading={isGenerating}
                  disabled={!currentLocation}
                >
                  <QrCode className="h-4 w-4" />
                  Generate QR Code
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* QR Code Display */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                QR Code Preview
              </h3>
              
              {qrCodeUrl ? (
                <div className="text-center space-y-4">
                  <div className="bg-white p-4 rounded-lg border-2 border-gray-200 inline-block">
                    <img src={qrCodeUrl} alt="Attendance QR Code" className="w-64 h-64" />
                  </div>
                  
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>Class:</strong> {formData.className}</p>
                    <p><strong>Subject:</strong> {formData.subject}</p>
                    <p><strong>Date:</strong> {formData.date}</p>
                    <p><strong>Time:</strong> {formData.time}</p>
                    <p><strong>Security Code:</strong> {formData.oneTimePad}</p>
                  </div>
                  
                  <div className="flex gap-4">
                    <Button onClick={downloadQRCode} className="flex-1">
                      Download QR Code
                    </Button>
                    <Button 
                      onClick={() => setQrCodeUrl('')}
                      variant="secondary"
                      className="flex-1"
                    >
                      Generate New
                    </Button>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg text-left">
                    <h4 className="font-semibold text-blue-800 mb-2">Instructions:</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Students must scan this QR code to mark attendance</li>
                      <li>• QR code is valid only within 10 meters of this location</li>
                      <li>• Each QR code can only be used once per student</li>
                      <li>• Display this QR code in the classroom for students to scan</li>
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <QrCode className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600">QR code will appear here</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Fill the form and click "Generate QR Code"
                  </p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default FacultyQRAttendance;