import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ChartsSection: React.FC = () => {
  const lineData = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 600 },
    { name: 'Mar', value: 800 },
    { name: 'Apr', value: 1200 },
    { name: 'May', value: 1000 },
    { name: 'Jun', value: 1400 },
  ];

  const pieData = [
    { name: 'AI Content', value: 45, color: '#8B5CF6' },
    { name: 'User Generated', value: 30, color: '#3B82F6' },
    { name: 'Curated', value: 25, color: '#10B981' },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-dark-surface rounded-lg p-4 border border-dark-border">
        <h4 className="text-sm font-medium text-white mb-3">Engagement Trend</h4>
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={lineData}>
            <XAxis dataKey="name" hide />
            <YAxis hide />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#8B5CF6" 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-dark-surface rounded-lg p-4 border border-dark-border">
        <h4 className="text-sm font-medium text-white mb-3">Content Distribution</h4>
        <ResponsiveContainer width="100%" height={120}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={20}
              outerRadius={40}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="space-y-1 mt-2">
          {pieData.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-xs">
              <div className="flex items-center">
                <div 
                  className="w-2 h-2 rounded-full mr-2" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-gray-400">{item.name}</span>
              </div>
              <span className="text-white">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChartsSection;