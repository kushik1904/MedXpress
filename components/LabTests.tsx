
import React, { useState } from 'react';
import { Search, FlaskConical, Clock, ShieldCheck, Check, ChevronRight, MapPin, X, Calendar, Building2, Filter } from 'lucide-react';

interface LabTest {
  id: number;
  title: string;
  provider: string; // Hospital or Lab Name
  type: 'Package' | 'Test';
  price: number;
  originalPrice: number;
  discount: number;
  description: string;
  features: string[];
  reportTime: string;
}

const HOSPITALS = [
  "All Providers",
  "Apollo Hospitals",
  "Max Healthcare",
  "Metropolis Labs",
  "Dr. Lal PathLabs",
  "Fortis Hospital"
];

const LAB_TESTS: LabTest[] = [
  {
    id: 1,
    title: "Comprehensive Full Body Checkup",
    provider: "Apollo Hospitals",
    type: "Package",
    price: 1499,
    originalPrice: 2999,
    discount: 50,
    description: "A complete health assessment covering all vital organs.",
    features: ["80+ Tests Included", "Liver & Kidney Profile", "Thyroid Profile", "Blood Sugar Fasting"],
    reportTime: "24 Hours"
  },
  {
    id: 2,
    title: "Diabetes Care Package",
    provider: "Dr. Lal PathLabs",
    type: "Package",
    price: 699,
    originalPrice: 1200,
    discount: 41,
    description: "Essential screening for diabetic patients.",
    features: ["HbA1c", "Fasting Blood Sugar", "Urine Routine", "Lipid Profile"],
    reportTime: "12 Hours"
  },
  {
    id: 3,
    title: "Thyroid Profile (Total)",
    provider: "Metropolis Labs",
    type: "Test",
    price: 399,
    originalPrice: 800,
    discount: 50,
    description: "Check your T3, T4 and TSH levels.",
    features: ["T3, T4, TSH"],
    reportTime: "12-16 Hours"
  },
  {
    id: 4,
    title: "Vitamin B12 & D3 Combo",
    provider: "Max Healthcare",
    type: "Package",
    price: 899,
    originalPrice: 1800,
    discount: 50,
    description: "Check for common nutritional deficiencies.",
    features: ["Vitamin B12", "Vitamin D3 (25-OH)"],
    reportTime: "24 Hours"
  },
  {
    id: 5,
    title: "Complete Blood Count (CBC)",
    provider: "Fortis Hospital",
    type: "Test",
    price: 299,
    originalPrice: 400,
    discount: 25,
    description: "Basic blood test for overall health monitoring.",
    features: ["Hemoglobin", "WBC, RBC, Platelets"],
    reportTime: "6 Hours"
  },
  {
    id: 6,
    title: "Women's Wellness Premium",
    provider: "Apollo Hospitals",
    type: "Package",
    price: 1999,
    originalPrice: 3500,
    discount: 42,
    description: "Tailored health checkup for women.",
    features: ["Thyroid", "Iron Studies", "Hormone Profile", "Complete Hemogram"],
    reportTime: "24 Hours"
  }
];

const LabTests: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('All Providers');
  const [selectedTest, setSelectedTest] = useState<LabTest | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  
  // Form State
  const [bookingDate, setBookingDate] = useState('');
  const [address, setAddress] = useState('');
  const [patientName, setPatientName] = useState('Alex Morgan');
  const [isSuccess, setIsSuccess] = useState(false);

  const filteredTests = LAB_TESTS.filter(test => {
    const matchesSearch = test.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          test.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProvider = selectedProvider === 'All Providers' || test.provider === selectedProvider;
    
    return matchesSearch && matchesProvider;
  });

  const handleBookClick = (test: LabTest) => {
    setSelectedTest(test);
    setIsBookingModalOpen(true);
    setIsSuccess(false);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking process
    setTimeout(() => {
        setIsSuccess(true);
        setTimeout(() => {
            setIsBookingModalOpen(false);
            setSelectedTest(null);
            setBookingDate('');
            setAddress('');
        }, 2000);
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-blue-200 mb-2 font-medium">
             <MapPin size={18} />
             <span>Home Sample Collection available in Bangalore</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-6">Lab Tests at Home</h1>
          <p className="text-blue-100 text-lg mb-8">Trusted by 5M+ families. Safe, hygienic, and accurate reports delivered to your app.</p>
          
          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4">
              <div className="bg-white p-2 rounded-2xl shadow-lg flex items-center flex-1">
                <Search className="text-slate-400 ml-3 flex-shrink-0" size={20} />
                <input 
                    type="text"
                    placeholder="Search for tests (e.g., CBC, Thyroid)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 px-4 py-2 outline-none text-slate-800 placeholder:text-slate-400 min-w-0"
                />
              </div>

              <div className="bg-white p-2 rounded-2xl shadow-lg flex items-center md:w-64 relative">
                 <Building2 className="text-slate-400 ml-3 flex-shrink-0" size={20} />
                 <select 
                    value={selectedProvider}
                    onChange={(e) => setSelectedProvider(e.target.value)}
                    className="w-full px-3 py-2 outline-none text-slate-800 font-medium bg-transparent appearance-none cursor-pointer"
                 >
                    {HOSPITALS.map((hospital, idx) => (
                        <option key={idx} value={hospital}>{hospital}</option>
                    ))}
                 </select>
                 <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <Filter size={16} />
                 </div>
              </div>
          </div>

        </div>
        
        {/* Decorative Background Icon */}
        <FlaskConical className="absolute -right-12 -bottom-12 text-white opacity-10" size={300} />
      </div>

      {/* Benefits Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
            { icon: ShieldCheck, title: "100% Safe & Hygienic", desc: "NABL Accredited Labs" },
            { icon: Clock, title: "On-Time Sample Collection", desc: "6 AM - 8 PM slots available" },
            { icon: Check, title: "Accurate Reports", desc: "Verified by MD Pathologists" }
        ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                    <item.icon size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">{item.title}</h3>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
            </div>
        ))}
      </div>

      {/* Tests Grid */}
      <div>
         <div className="flex justify-between items-end mb-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Popular Tests & Packages</h2>
                <p className="text-slate-500 text-sm mt-1">Showing results for {selectedProvider}</p>
            </div>
            <button className="text-blue-600 font-semibold hover:underline">View All</button>
         </div>

         {filteredTests.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Search size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">No tests found</h3>
                <p className="text-slate-500">Try adjusting your search or filters.</p>
            </div>
         ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTests.map(test => (
                    <div key={test.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col relative overflow-hidden">
                        {/* Discount Badge */}
                        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                            {test.discount}% OFF
                        </div>

                        <div className="flex items-start gap-4 mb-4">
                            <div className={`p-3 rounded-2xl ${test.type === 'Package' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'}`}>
                                <FlaskConical size={28} />
                            </div>
                            <div>
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                    test.type === 'Package' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                }`}>
                                    {test.type}
                                </span>
                                <h3 className="font-bold text-lg text-slate-800 mt-1 leading-tight group-hover:text-blue-600 transition-colors">
                                    {test.title}
                                </h3>
                                <div className="flex items-center gap-1 mt-1 text-xs font-medium text-slate-500">
                                    <Building2 size={12} />
                                    {test.provider}
                                </div>
                            </div>
                        </div>

                        <p className="text-sm text-slate-500 mb-4 h-10 line-clamp-2">
                            {test.description}
                        </p>

                        <div className="bg-slate-50 rounded-xl p-3 mb-4 space-y-2">
                            {test.features.slice(0, 3).map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                                    <Check size={12} className="text-emerald-500" />
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                            <div>
                                <p className="text-xs text-slate-400 line-through">₹{test.originalPrice}</p>
                                <p className="text-xl font-bold text-slate-800">₹{test.price}</p>
                            </div>
                            <button 
                                onClick={() => handleBookClick(test)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 transition active:scale-95"
                            >
                                Book
                            </button>
                        </div>
                        
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-purple-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                    </div>
                ))}
            </div>
         )}
      </div>

      {/* Booking Modal */}
      {isBookingModalOpen && selectedTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsBookingModalOpen(false)}></div>
            
            <div className="relative bg-white rounded-3xl w-full max-w-md overflow-hidden animate-fade-in shadow-2xl">
                {isSuccess ? (
                    <div className="p-12 flex flex-col items-center justify-center text-center">
                        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500 mb-6 animate-bounce">
                            <Check size={40} strokeWidth={4} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800">Booking Confirmed!</h3>
                        <p className="text-slate-500 mt-2">
                            Your booking ID is <span className="font-mono font-bold text-slate-800">#LB-{Math.floor(Math.random()*10000)}</span>
                        </p>
                        <p className="text-sm text-slate-400 mt-4">A phlebotomist from <span className="font-bold">{selectedTest.provider}</span> will visit shortly.</p>
                    </div>
                ) : (
                    <>
                        <div className="bg-slate-50 p-6 border-b border-slate-100 flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-lg text-slate-800">Book {selectedTest.type}</h3>
                                <div className="flex flex-col">
                                    <p className="text-blue-600 text-sm font-semibold">{selectedTest.title}</p>
                                    <p className="text-slate-500 text-xs flex items-center gap-1 mt-0.5">
                                        <Building2 size={10} /> {selectedTest.provider}
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => setIsBookingModalOpen(false)} className="bg-white p-1 rounded-full text-slate-400 hover:text-slate-600 border border-slate-200">
                                <X size={20} />
                            </button>
                        </div>
                        
                        <form onSubmit={handleConfirmBooking} className="p-6 space-y-4">
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Patient Name</label>
                                <input 
                                    type="text" 
                                    value={patientName}
                                    onChange={(e) => setPatientName(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required 
                                />
                            </div>
                            
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Sample Collection Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input 
                                        type="date" 
                                        value={bookingDate}
                                        onChange={(e) => setBookingDate(e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required 
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Home Address</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-3 text-slate-400" size={18} />
                                    <textarea 
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        placeholder="Enter full address for sample collection"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px] resize-none"
                                        required 
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <div className="flex justify-between items-center mb-4 text-sm">
                                    <span className="text-slate-500">Total Amount</span>
                                    <span className="font-bold text-xl text-slate-800">₹{selectedTest.price}</span>
                                </div>
                                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition">
                                    Confirm Booking <ChevronRight size={20} />
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default LabTests;
