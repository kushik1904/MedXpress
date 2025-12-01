import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Heart, Thermometer } from 'lucide-react';

const heartRateData = [
  { time: '08:00', value: 72 },
  { time: '10:00', value: 75 },
  { time: '12:00', value: 85 },
  { time: '14:00', value: 78 },
  { time: '16:00', value: 74 },
  { time: '18:00', value: 70 },
  { time: '20:00', value: 68 },
];

const bpData = [
  { day: 'Mon', systolic: 120, diastolic: 80 },
  { day: 'Tue', systolic: 118, diastolic: 78 },
  { day: 'Wed', systolic: 122, diastolic: 82 },
  { day: 'Thu', systolic: 119, diastolic: 79 },
  { day: 'Fri', systolic: 121, diastolic: 81 },
  { day: 'Sat', systolic: 117, diastolic: 76 },
  { day: 'Sun', systolic: 120, diastolic: 80 },
];

const Analytics: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold text-slate-800">Health Analytics</h2>
        <div className="flex gap-2">
            <select className="bg-white border border-slate-200 text-slate-600 text-sm rounded-lg px-3 py-2 outline-none focus:border-blue-500">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last 3 Months</option>
            </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Heart Rate Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-rose-50 text-rose-500 rounded-lg">
              <Heart size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Heart Rate</h3>
              <p className="text-sm text-slate-400">Avg. 74 BPM today</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={heartRateData}>
                <defs>
                  <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[60, 100]} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="value" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorHr)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Blood Pressure Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-50 text-blue-500 rounded-lg">
              <Activity size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Blood Pressure</h3>
              <p className="text-sm text-slate-400">Avg. 120/80 mmHg</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bpData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} domain={[60, 140]} />
                <Tooltip 
                   contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Line type="monotone" dataKey="systolic" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6', strokeWidth: 0}} />
                <Line type="monotone" dataKey="diastolic" stroke="#93c5fd" strokeWidth={3} dot={{r: 4, fill: '#93c5fd', strokeWidth: 0}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Additional Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-emerald-600 font-medium mb-1">Sleep Quality</p>
                    <h4 className="text-3xl font-bold text-emerald-900">7h 45m</h4>
                </div>
                <div className="bg-white p-2 rounded-lg shadow-sm">
                    <span className="text-xl">😴</span>
                </div>
            </div>
            <div className="mt-4 w-full bg-emerald-200 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{width: '85%'}}></div>
            </div>
         </div>

         <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-orange-600 font-medium mb-1">Body Temperature</p>
                    <h4 className="text-3xl font-bold text-orange-900">98.6°F</h4>
                </div>
                <div className="bg-white p-2 rounded-lg shadow-sm text-orange-500">
                    <Thermometer size={24} />
                </div>
            </div>
            <p className="mt-4 text-sm text-orange-700">Consistent for 14 days</p>
         </div>

         <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-indigo-600 font-medium mb-1">Weight</p>
                    <h4 className="text-3xl font-bold text-indigo-900">165 lbs</h4>
                </div>
                <div className="bg-white p-2 rounded-lg shadow-sm text-indigo-500">
                    <Activity size={24} />
                </div>
            </div>
            <p className="mt-4 text-sm text-indigo-700">-2 lbs since last month</p>
         </div>
      </div>
    </div>
  );
};

export default Analytics;
