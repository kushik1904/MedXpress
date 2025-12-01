
import React, { useState } from 'react';
import { Search, Star, Filter, MapPin, CheckCircle2, ChevronDown } from 'lucide-react';

// Enhanced Mock Doctors Data matching the requested detailed style
export const DOCTORS = [
  {
    id: 1,
    name: "Dr. Palak Ashwin Deshmukh",
    specialty: "Dermatologist",
    qualifications: "MBBS, MD - DVL",
    experience: "16 years of Experience",
    location: "Dr Sawhney Path Lab, Yamunanagar",
    rating: 4.6,
    patientStories: 49,
    price: 299,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    isOnline: true,
    languages: ["English", "Hindi"]
  },
  {
    id: 2,
    name: "Dr. Bulbul Yadav",
    specialty: "Dermatologist",
    qualifications: "MBBS, MD - DVL",
    experience: "6 years of Experience",
    location: "Nirmla Hospital And Research Centre, Jaipur",
    rating: 4.7,
    patientStories: 114,
    price: 299,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400", // Using a male image placeholder for variety, though name suggests female in prompt, sticking to provided assets
    isOnline: true,
    languages: ["English", "Hindi"]
  },
  {
    id: 3,
    name: "Dr. Afroz Alam",
    specialty: "General Physician",
    qualifications: "MBBS, MD - General Medicine",
    experience: "14 years of Experience",
    location: "VVHX+86R, Lucknow",
    rating: 4.5,
    patientStories: 635,
    price: 299,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    isOnline: true,
    languages: ["English", "Urdu"]
  },
  {
    id: 4,
    name: "Dr. Anjali Gupta",
    specialty: "Gynecologist",
    qualifications: "MBBS, MS - Obstetrics & Gynaecology",
    experience: "10 years of Experience",
    location: "Apollo Hospitals, Bangalore",
    rating: 4.9,
    patientStories: 892,
    price: 499,
    image: "https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&q=80&w=400",
    isOnline: true,
    languages: ["English", "Hindi", "Kannada"]
  },
  {
    id: 5,
    name: "Dr. Rajesh Kumar",
    specialty: "Cardiologist",
    qualifications: "MBBS, DM - Cardiology",
    experience: "22 years of Experience",
    location: "Fortis Escorts, Delhi",
    rating: 4.8,
    patientStories: 1240,
    price: 800,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
    isOnline: false,
    languages: ["English", "Hindi"]
  },
  {
    id: 6,
    name: "Dr. Priya Sharma",
    specialty: "Pediatrician",
    qualifications: "MBBS, MD - Pediatrics",
    experience: "8 years of Experience",
    location: "Rainbow Children's Hospital, Hyderabad",
    rating: 4.8,
    patientStories: 450,
    price: 350,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400",
    isOnline: true,
    languages: ["English", "Telugu"]
  }
];

interface DoctorListProps {
  onSelectDoctor: (doctor: any) => void;
}

const DoctorList: React.FC<DoctorListProps> = ({ onSelectDoctor }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const specialties = ['All', ...Array.from(new Set(DOCTORS.map(d => d.specialty)))];

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-10">
      {/* Header Section */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Popular Doctors Available</h2>
        <p className="text-slate-500 mb-6">Book appointments with top specialists in your city.</p>
        
        <div className="flex flex-col md:flex-row gap-4">
           <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Search by name, specialty, or clinic..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-700"
              />
           </div>
           
           <div className="relative md:w-64">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <select 
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none font-medium text-slate-700 cursor-pointer"
              >
                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
           </div>
        </div>
      </div>

      {/* Doctor Cards List */}
      <div className="space-y-6">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 p-6 flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-center">
            
            {/* Left: Image & View Profile */}
            <div className="flex flex-col items-center gap-3 w-full md:w-auto flex-shrink-0">
               <div className="relative">
                 <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-slate-50 shadow-sm" 
                 />
                 {doctor.isOnline && (
                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full" title="Online"></div>
                 )}
               </div>
               <button className="text-blue-600 text-sm font-semibold hover:underline">
                 View Profile
               </button>
            </div>

            {/* Middle: Details */}
            <div className="flex-1 min-w-0 w-full">
               <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
                    {doctor.name}
                  </h3>
                  <p className="text-slate-500 text-sm">{doctor.experience}</p>
                  <p className="text-slate-700 font-medium text-sm">{doctor.qualifications} | {doctor.specialty}</p>
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm mt-1">
                     <MapPin size={14} className="flex-shrink-0" />
                     <span className="truncate">{doctor.location}</span>
                  </div>
               </div>

               <div className="mt-4 border-t border-dashed border-slate-200 pt-3 flex items-center gap-4">
                  <div className="bg-emerald-600 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
                     <Star size={10} fill="currentColor" /> {doctor.rating}
                  </div>
                  <a href="#" className="text-slate-600 text-sm font-medium hover:text-blue-600 hover:underline">
                    {doctor.patientStories} Patient Stories
                  </a>
               </div>
            </div>

            {/* Right: Actions & Price */}
            <div className="flex flex-col items-center md:items-end gap-2 w-full md:w-auto flex-shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 mt-2 md:mt-0">
               <span className="text-slate-500 text-sm">Consultation Fee</span>
               <div className="flex items-baseline gap-1">
                  <span className="text-slate-800 text-xl font-bold">₹ {doctor.price}/-</span>
               </div>
               
               <button 
                 onClick={() => onSelectDoctor(doctor)}
                 disabled={!doctor.isOnline}
                 className={`mt-2 w-full md:w-40 py-2.5 rounded-full font-bold text-sm transition-all transform active:scale-95 border ${
                    doctor.isOnline 
                      ? 'bg-white text-blue-600 border-blue-600 hover:bg-blue-50' 
                      : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                 }`}
               >
                 {doctor.isOnline ? "Consult Now" : "Offline"}
               </button>
               
               {doctor.isOnline && (
                 <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1 mt-1">
                   <CheckCircle2 size={10} /> Available Today
                 </span>
               )}
            </div>

          </div>
        ))}

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
             <p className="text-slate-500 text-lg">No doctors found matching your criteria.</p>
          </div>
        )}

        <div className="flex justify-center pt-6">
            <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2">
                View more <ChevronDown size={16} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorList;
