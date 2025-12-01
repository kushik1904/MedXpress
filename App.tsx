
import React, { useState } from 'react';
import { LayoutDashboard, Calendar, FileText, Video, Activity, Menu, X, Bot, LogOut, Plus, ShoppingBag, FlaskConical, Settings as SettingsIcon, Phone, ShieldCheck, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import Dashboard from './components/Dashboard';
import VideoConsultation from './components/VideoConsultation';
import AIAssistant from './components/AIAssistant';
import Analytics from './components/Analytics';
import Login from './components/Login';
import DoctorList from './components/DoctorList';
import AppointmentModal from './components/AppointmentModal';
import HealthRecords from './components/HealthRecords';
import Shopping from './components/Shopping';
import LabTests from './components/LabTests';
import Settings from './components/Settings';
import Logo from './components/Logo';
import WelcomeAnimation from './components/WelcomeAnimation';
import { Appointment, VitalSign, ViewState } from './types';

// Mock Data
const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    doctorName: 'Dr. Sarah Jenkins',
    specialty: 'Cardiologist',
    date: 'Today',
    time: '10:00 AM',
    status: 'upcoming',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    doctorName: 'Dr. Mike Chen',
    specialty: 'General Practitioner',
    date: 'Oct 24, 2023',
    time: '2:30 PM',
    status: 'completed',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200'
  }
];

const MOCK_VITALS: VitalSign[] = [
  { name: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', trend: 'stable', icon: 'heart' },
  { name: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', trend: 'up', icon: 'activity' },
  { name: 'Temperature', value: '98.6', unit: '°F', status: 'normal', trend: 'stable', icon: 'thermometer' },
  { name: 'Weight', value: '165', unit: 'lbs', status: 'warning', trend: 'down', icon: 'scale' },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeDoctor, setActiveDoctor] = useState<any>(null);
  const [showEmergencyBanner, setShowEmergencyBanner] = useState(true);
  const [showCookieConsent, setShowCookieConsent] = useState(true);
  const [showWelcomeAnimation, setShowWelcomeAnimation] = useState(false);
  
  // Appointment State
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  // Handle Login Flow
  const handleLogin = () => {
    setIsAuthenticated(true);
    setShowWelcomeAnimation(true);
    
    // Remove welcome animation after 3 seconds (matching the CSS animation duration)
    setTimeout(() => {
      setShowWelcomeAnimation(false);
    }, 3000);
  };

  // Authentication Guard
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const handleAddAppointment = (newAppointment: Appointment) => {
    setAppointments(prev => [newAppointment, ...prev]);
  };

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        // Reset doctor selection if navigating away or back to consultation
        if (view !== 'consultation') {
            setActiveDoctor(null);
        }
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-4 px-6 py-4 transition-all duration-200 border-l-4 ${
        currentView === view 
          ? 'bg-blue-50 border-blue-600 text-blue-700' 
          : 'border-transparent text-slate-500 hover:bg-white/50 hover:text-slate-800'
      }`}
    >
      <Icon size={20} className={currentView === view ? 'text-blue-600' : 'text-slate-400'} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800">
      
      {/* Welcome Animation Overlay */}
      {showWelcomeAnimation && <WelcomeAnimation username="Alex" />}

      {/* 1. Official Emergency Banner */}
      {showEmergencyBanner && (
        <div className="bg-red-600 text-white px-4 py-2 text-sm font-medium flex justify-between items-center z-[60] relative">
          <div className="flex items-center gap-2 max-w-5xl mx-auto w-full justify-center">
             <div className="bg-white/20 p-1 rounded-full">
               <Phone size={14} fill="currentColor" />
             </div>
             <span>
               Medical Emergency? Call <strong>112</strong> or <strong>911</strong> immediately. This app is for non-emergency consultations.
             </span>
          </div>
          <button onClick={() => setShowEmergencyBanner(false)} className="text-white/80 hover:text-white absolute right-4">
             <X size={18} />
          </button>
        </div>
      )}
      
      <div className="flex-1 flex overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden fixed top-[40px] w-full bg-white/90 backdrop-blur-md z-50 px-4 py-3 shadow-sm flex justify-between items-center border-b border-slate-100">
          <div className="flex items-center gap-3">
              {/* Logo with intrinsic colors */}
              <Logo className="w-12 h-12" />
              <span className="font-bold text-xl tracking-tight text-slate-800">MediXpress</span>
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Sidebar Navigation */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-40 w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/50 shadow-xl lg:shadow-none transform transition-transform duration-300 ease-in-out mt-10 lg:mt-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="h-full flex flex-col">
            {/* Logo Area - Increased size, No external tint */}
            <div className="p-6 flex flex-col items-center gap-2 border-b border-slate-50/50">
              <Logo className="w-28 h-28 drop-shadow-md" />
              {/* Removed text label since it's in the logo now, or kept minimal */}
            </div>

            {/* Nav Links */}
            <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
              <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
              <NavItem view="consultation" icon={Video} label="Consultations" />
              <NavItem view="ai-assistant" icon={Bot} label="AI Health Assistant" />
              <NavItem view="appointments" icon={Calendar} label="Appointments" />
              <NavItem view="records" icon={FileText} label="Health Records" />
              <NavItem view="shopping" icon={ShoppingBag} label="Shopping" />
              <NavItem view="lab-tests" icon={FlaskConical} label="Lab Tests" />
              <div className="pt-4 mt-4 border-t border-slate-100">
                 <NavItem view="settings" icon={SettingsIcon} label="Account & Settings" />
              </div>
            </nav>

            {/* User Profile Snippet */}
            <div className="p-6 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=100" alt="User" className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">Alex Morgan</p>
                  <p className="text-xs text-slate-500 truncate">ID: #MX-8821</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAuthenticated(false)}
                className="w-full flex items-center justify-center gap-2 text-slate-500 hover:text-red-500 transition text-sm py-2"
              >
                  <LogOut size={16} />
                  Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div 
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col h-full overflow-hidden">
          <div className="flex-1 overflow-auto">
             <div className="p-4 lg:p-8 pt-20 lg:pt-8 min-h-full">
                <div className="max-w-7xl mx-auto pb-12">
                    {currentView === 'dashboard' && (
                    <Dashboard 
                        appointments={appointments}
                        vitals={MOCK_VITALS}
                        onNavigate={(view) => {
                          setCurrentView(view);
                          if (view === 'consultation') setActiveDoctor(null);
                        }}
                    />
                    )}
                    
                    {currentView === 'consultation' && !activeDoctor && (
                      <DoctorList onSelectDoctor={(doctor) => setActiveDoctor(doctor)} />
                    )}

                    {currentView === 'consultation' && activeDoctor && (
                      <VideoConsultation 
                        doctor={activeDoctor} 
                        onEndCall={() => setActiveDoctor(null)} 
                      />
                    )}

                    {currentView === 'ai-assistant' && (
                    <AIAssistant />
                    )}

                    {currentView === 'appointments' && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-slate-800">My Appointments</h2>
                                <button 
                                  onClick={() => setIsAppointmentModalOpen(true)}
                                  className="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center gap-2"
                                >
                                    <Plus size={20} />
                                    New Appointment
                                </button>
                            </div>
                            
                            {appointments.length === 0 ? (
                              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center border border-slate-100">
                                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                                  <Calendar size={32} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-800">No appointments scheduled</h3>
                                <p className="text-slate-500 mt-2">Book your first consultation today.</p>
                              </div>
                            ) : (
                              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                                  {appointments.map((app) => (
                                      <div key={app.id} className="p-6 border-b border-slate-50 last:border-0 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-white transition-colors">
                                          <div className="flex items-center gap-4">
                                              <img src={app.avatar} alt={app.doctorName} className="w-14 h-14 rounded-2xl object-cover shadow-sm" />
                                              <div>
                                                  <h3 className="font-bold text-lg text-slate-800">{app.doctorName}</h3>
                                                  <p className="text-slate-500 text-sm font-medium">{app.specialty}</p>
                                              </div>
                                          </div>
                                          <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                              <div className="text-right">
                                                  <p className="font-bold text-slate-800">{app.date}</p>
                                                  <p className="text-sm text-slate-500 font-medium">{app.time}</p>
                                              </div>
                                              <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${
                                                  app.status === 'upcoming' ? 'bg-emerald-100 text-emerald-700' : 
                                                  app.status === 'completed' ? 'bg-slate-100 text-slate-600' : 'bg-red-100 text-red-700'
                                              }`}>
                                                  {app.status}
                                              </span>
                                          </div>
                                      </div>
                                  ))}
                              </div>
                            )}
                        </div>
                    )}

                    {currentView === 'records' && (
                        <HealthRecords />
                    )}

                    {currentView === 'shopping' && (
                        <Shopping />
                    )}

                    {currentView === 'lab-tests' && (
                        <LabTests />
                    )}

                    {currentView === 'settings' && (
                        <Settings />
                    )}
                </div>

                {/* 2. Official Footer */}
                <footer className="mt-auto border-t border-slate-200 bg-white rounded-3xl p-8 lg:p-12 mb-4">
                   <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                      <div className="space-y-4">
                          <div className="flex items-center gap-3">
                              <Logo className="w-12 h-12" />
                              <span className="font-bold text-lg tracking-tight text-slate-800">MediXpress</span>
                          </div>
                          <p className="text-slate-500 text-sm leading-relaxed">
                            Trusted by 5M+ families. MediXpress is your comprehensive partner in digital healthcare, connecting you with certified specialists instantly.
                          </p>
                          <div className="flex gap-4">
                             <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 transition"><Facebook size={18} /></a>
                             <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-blue-400 transition"><Twitter size={18} /></a>
                             <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-pink-600 transition"><Instagram size={18} /></a>
                             <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-blue-800 transition"><Linkedin size={18} /></a>
                          </div>
                      </div>
                      
                      <div>
                          <h4 className="font-bold text-slate-800 mb-4">For Patients</h4>
                          <ul className="space-y-2 text-sm text-slate-500">
                             <li><a href="#" className="hover:text-blue-600">Search for Doctors</a></li>
                             <li><a href="#" className="hover:text-blue-600">Online Consultation</a></li>
                             <li><a href="#" className="hover:text-blue-600">Book Lab Tests</a></li>
                             <li><a href="#" className="hover:text-blue-600">Order Medicines</a></li>
                             <li><a href="#" className="hover:text-blue-600">Health Articles</a></li>
                          </ul>
                      </div>

                      <div>
                          <h4 className="font-bold text-slate-800 mb-4">Company</h4>
                          <ul className="space-y-2 text-sm text-slate-500">
                             <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                             <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
                             <li><a href="#" className="hover:text-blue-600">Careers</a></li>
                             <li><a href="#" className="hover:text-blue-600">Press</a></li>
                             <li><a href="#" className="hover:text-blue-600">Corporate Partners</a></li>
                          </ul>
                      </div>

                      <div>
                          <h4 className="font-bold text-slate-800 mb-4">Legal & Security</h4>
                          <ul className="space-y-2 text-sm text-slate-500">
                             <li><a href="#" className="hover:text-blue-600 flex items-center gap-1"><ShieldCheck size={14} /> Privacy Policy</a></li>
                             <li><a href="#" className="hover:text-blue-600">Terms & Conditions</a></li>
                             <li><a href="#" className="hover:text-blue-600">Cookie Policy</a></li>
                             <li><a href="#" className="hover:text-blue-600">Grievance Officer</a></li>
                          </ul>
                          <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-400">
                              <p>ISO 27001 Certified</p>
                              <p>HIPAA Compliant Platform</p>
                          </div>
                      </div>
                   </div>
                   <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
                      <p>© 2025 MediXpress Technologies Pvt Ltd. All rights reserved.</p>
                      <p className="flex items-center gap-1">Made with <Heart size={10} className="text-red-500 fill-current" /> for better health</p>
                   </div>
                </footer>
             </div>
          </div>
        </main>
      </div>

      {/* Cookie Consent Banner */}
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 animate-fade-in">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
             <div className="flex-1">
                <p className="text-sm text-slate-600">
                   We use cookies to enhance your user experience, analyze site traffic, and assist in our marketing efforts. 
                   By using our website, you agree to our <a href="#" className="text-blue-600 font-semibold hover:underline">Privacy Policy</a> and <a href="#" className="text-blue-600 font-semibold hover:underline">Cookie Policy</a>.
                </p>
             </div>
             <div className="flex gap-3">
                <button 
                  onClick={() => setShowCookieConsent(false)}
                  className="px-6 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition"
                >
                   Preferences
                </button>
                <button 
                  onClick={() => setShowCookieConsent(false)}
                  className="px-6 py-2 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition shadow-lg shadow-slate-200"
                >
                   Accept All
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <AppointmentModal 
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        onBook={handleAddAppointment}
      />
    </div>
  );
};

export default App;
