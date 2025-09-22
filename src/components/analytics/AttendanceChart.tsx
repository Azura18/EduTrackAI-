import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { format, startOfWeek, addDays, parseISO } from 'date-fns';
import { AttendanceRecord } from '../../types';

interface AttendanceChartProps {
  attendance: AttendanceRecord[];
  type: 'weekly' | 'monthly';
}

const AttendanceChart: React.FC<AttendanceChartProps> = ({ attendance, type }) => {
  const prepareWeeklyData = () => {
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    const data = weekDays.map((day, index) => {
      const date = format(addDays(weekStart, index), 'yyyy-MM-dd');
      const dayAttendance = attendance.filter(record => 
        record.date === date && record.status === 'present'
      );
      
      return {
        day,
        present: dayAttendance.length,
        date
      };
    });
    
    return data;
  };

  const prepareMonthlyData = () => {
    const monthlyStats: { [key: string]: number } = {};
    
    attendance.forEach(record => {
      if (record.status === 'present') {
        const month = format(parseISO(record.date), 'MMM yyyy');
        monthlyStats[month] = (monthlyStats[month] || 0) + 1;
      }
    });
    
    return Object.entries(monthlyStats).map(([month, count]) => ({
      month,
      present: count
    }));
  };

  const data = type === 'weekly' ? prepareWeeklyData() : prepareMonthlyData();

  if (type === 'weekly') {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Weekly Attendance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="present" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Monthly Attendance</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line 
            type="monotone" 
            dataKey="present" 
            stroke="#3B82F6" 
            strokeWidth={3}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceChart;