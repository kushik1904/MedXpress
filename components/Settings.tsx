
import React, { useState } from 'react';
import { User, CreditCard, Shield, Bell, ChevronRight, Upload, Smartphone, Lock, FileText, CheckCircle2 } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'insurance' | 'security'>('insurance');

  return (
    <div className="animate-fade-in max-w-4xl mx-auto pb-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Account & Settings</h2>
        <p className="text-slate-500 mt-1">Manage your medical profile, insurance details, and security preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-2">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'profile' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            <User size={18} /> Profile & Medical ID
          </button>
          <button 
            onClick={() => setActiveTab('insurance')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'insurance' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            <CreditCard size={18} /> Insurance & Payment
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'security' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            <Shield size={18} /> Privacy & Security
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          
          {activeTab === 'insurance' && (
            <div className="space-y-6">
              {/* Active Insurance Card */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-32 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-16 -mt-16 pointer-events-none"></div>
                
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Health Insurance Provider</p>
                    <h3 className="text-2xl font-bold font-serif tracking-wide">BlueCross BlueShield</h3>
                  </div>
                  <Shield className="text-blue-400" size={32} />
                </div>

                <div className="space-y-6 relative z-10">
                  <div className="flex gap-8">
                     <div>
                       <p className="text-slate-400 text-[10px] uppercase font-bold">Policy Holder</p>
                       <p className="font-medium text-lg">ALEX MORGAN</p>
                     </div>
                     <div>
                       <p className="text-slate-400 text-[10px] uppercase font-bold">Member ID</p>
                       <p className="font-mono text-lg tracking-wider">XJ-992-883-01</p>
                     </div>
                  </div>
                  
                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                     <div>
                        <p className="text-slate-400 text-[10px] uppercase font-bold">Plan Type</p>
                        <p className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 size={14} /> Comprehensive Gold
                        </p>
                     </div>
                     <p className="text-xs text-slate-500">Exp: 12/2026</p>
                  </div>
                </div>
              </div>

              {/* Upload/Add Section */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-4">Coverage Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-sm text-slate-500 mb-1">Co-Pay (Specialist)</p>
                      <p className="font-bold text-slate-800 text-lg">₹ 500</p>
                   </div>
                   <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-sm text-slate-500 mb-1">Annual Deductible</p>
                      <p className="font-bold text-slate-800 text-lg">₹ 15,000</p>
                   </div>
                </div>
                
                <button className="mt-6 w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-medium hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                  <Upload size={20} />
                  Upload New Insurance Card
                </button>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
             <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-8">
                <div className="flex items-center gap-6">
                   <div className="relative">
                      <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200" className="w-24 h-24 rounded-full object-cover border-4 border-slate-50 shadow-md" alt="Profile" />
                      <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full border-2 border-white">
                        <Upload size={14} />
                      </button>
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-slate-800">Alex Morgan</h3>
                      <p className="text-slate-500">Male, 32 Years</p>
                      <p className="text-blue-600 text-sm font-medium mt-1">ID: #MX-8821</p>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Full Name</label>
                      <input type="text" defaultValue="Alex Morgan" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:border-blue-500" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Phone Number</label>
                      <input type="text" defaultValue="+91 98765 43210" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:border-blue-500" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Blood Group</label>
                      <select className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:border-blue-500">
                         <option>O+</option>
                         <option>A+</option>
                         <option>B+</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Known Allergies</label>
                      <input type="text" defaultValue="Penicillin, Peanuts" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:border-blue-500" />
                   </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                   <button className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200">
                      Save Changes
                   </button>
                </div>
             </div>
          )}

          {activeTab === 'security' && (
             <div className="space-y-4">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
                         <Shield size={24} />
                      </div>
                      <div>
                         <h3 className="font-bold text-slate-800">Two-Factor Authentication</h3>
                         <p className="text-sm text-slate-500">Add an extra layer of security to your account.</p>
                      </div>
                   </div>
                   <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                   </label>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                         <Smartphone size={24} />
                      </div>
                      <div>
                         <h3 className="font-bold text-slate-800">Login Alerts</h3>
                         <p className="text-sm text-slate-500">Get notified of new sign-ins.</p>
                      </div>
                   </div>
                   <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                   </label>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100">
                   <h3 className="font-bold text-slate-800 mb-4">Device Management</h3>
                   <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                         <div className="flex items-center gap-3">
                            <Smartphone size={20} className="text-slate-400" />
                            <div>
                               <p className="text-sm font-bold text-slate-700">iPhone 14 Pro</p>
                               <p className="text-xs text-slate-400">Bangalore, India • Active Now</p>
                            </div>
                         </div>
                         <span className="text-xs font-bold text-emerald-600">Current</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                         <div className="flex items-center gap-3">
                            <Lock size={20} className="text-slate-400" />
                            <div>
                               <p className="text-sm font-bold text-slate-700">Chrome on Windows</p>
                               <p className="text-xs text-slate-400">Delhi, India • 2 days ago</p>
                            </div>
                         </div>
                         <button className="text-xs font-bold text-red-500 hover:underline">Revoke</button>
                      </div>
                   </div>
                </div>
             </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
