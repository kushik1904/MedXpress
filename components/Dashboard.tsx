
import React, { useState } from 'react';
import { Search, ShieldCheck, Users, Award, ChevronRight, ChevronDown, Quote, Star, CheckCircle2, Clock, Zap, Wallet, Smartphone, Activity, Building2, Lock } from 'lucide-react';
import { Appointment, VitalSign } from '../types';

interface DashboardProps {
  appointments: Appointment[];
  vitals: VitalSign[];
  onNavigate: (view: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categories = [
    { 
      title: "General Health", 
      img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=400"
    },
    { 
      title: "Child Care", 
      // Updated to a baby photo as requested
      img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=400"
    },
    { 
      title: "Women's Health", 
      img: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?auto=format&fit=crop&q=80&w=400"
    },
    { 
      title: "Skin & Hair", 
      img: "https://images.unsplash.com/photo-1561047029-3000c68339ca?auto=format&fit=crop&q=80&w=400"
    },
    { 
      title: "Stomach & Digestion", 
      img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400" 
    },
    { 
      title: "Mental Wellness", 
      // Updated to a therapy/counseling setting
      img: "https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?auto=format&fit=crop&q=80&w=400"
    },
  ];

  const testimonials = [
    {
      name: "Amit",
      location: "Kolkata",
      text: "I recently tried the MediXpress app for ordering my medicines and to my surprise the delivery was very quick!!! Also medicine was packed and handled properly."
    },
    {
      name: "Rajdeep",
      location: "Delhi",
      text: "Have purchased medicines from nearby chemist in the past and was not really sure about whole online order process...tried MediXpress app and it was good experience."
    },
    {
      name: "Alina",
      location: "Bengaluru",
      text: "My mother's daily medicine was not available in any of the chemist shops near my home...had to search for them online and found it available on MediXpress."
    },
    {
      name: "Rajesh",
      location: "Mumbai",
      text: "I have been using MediXpress app for sometime now for my family's medicine needs. The order process is very simple and easy and the discounts are great."
    }
  ];

  const faqs = [
    {
      question: "Is buying medicines online safe?",
      answer: "Absolutely! All our medicines undergo a three-step quality check process to ensure they are of high quality. We source our products only from licensed retail pharmacies. MediXpress is used by 5M+ users across 1200+ cities."
    },
    {
      question: "Why choose us for your medicine home delivery?",
      answer: "• Used by 5M+ customers\n• Delivery in 24-48* hours\n• Over 1L+ Products for you to select from\n• 3-step quality-checked products\n• Scheduled reminders for refills"
    },
    {
      question: "How do I order medicines from MediXpress?",
      answer: "Simply search for the medicines you need, add them to your cart, and upload your prescription. Our pharmacists will verify your prescription and confirm your order."
    }
  ];

  const benefits = [
    { title: "24X7 Consultation", desc: "Consult a doctor via audio/video anytime.", icon: Clock },
    { title: "Convenience", desc: "Access MD-level doctors across 22+ specialties.", icon: Smartphone },
    { title: "Time-saving", desc: "Schedule a doctor's appointment in under 10 minutes.", icon: Zap },
    { title: "Cost-effective", desc: "Book an appointment for just ₹199.", icon: Wallet },
    { title: "Flexibility", desc: "Connect with a doctor at your convenience.", icon: CalendarIcon },
    { title: "Access to specialists", desc: "Over 90,000+ specialist doctors.", icon: Users },
    { title: "Remote monitoring", desc: "Remote monitoring of any chronic condition.", icon: Activity },
  ];

  const specialitiesInfo = [
    { title: "Dermatology", desc: "A specialty that covers hair, nails, and skin disorders with both medical and surgical aspects." },
    { title: "Sexology", desc: "The study of human sexuality, including interests, behaviors, and functions." },
    { title: "Gynecology", desc: "Deals with women's health issues." },
    { title: "Otolaryngology (ENT)", desc: "Diagnosis and treatment of ear, nose, and throat disorders." },
    { title: "General Medicine", desc: "Diagnosis and non-surgical treatment of internal organ diseases." },
    { title: "Obstetrics", desc: "Care during pre-conception, pregnancy, childbirth, and post-delivery." },
  ];

  // Helper component for icon since Calendar is reserved
  function CalendarIcon(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
    )
  }

  return (
    <div className="space-y-12 animate-fade-in pb-12 font-sans">
      {/* Header Search Area */}
      <div className="bg-white rounded-b-3xl -mt-8 pt-8 pb-6 px-4 mb-6 shadow-sm border-b border-slate-100">
        <div className="max-w-4xl mx-auto space-y-4">
           {/* Search Bar */}
           <div className="bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-[#0f766e] focus-within:border-[#0f766e] transition-all shadow-sm">
             <div className="relative flex items-center w-full">
                <Search className="absolute left-4 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search for Medicine and Healthcare items..." 
                  className="w-full pl-12 pr-32 py-3 bg-transparent border-none focus:outline-none text-slate-700 placeholder:text-slate-400 font-medium"
                />
                <button className="absolute right-1 top-1 bottom-1 px-8 bg-[#0f766e] hover:bg-[#0d9488] text-white rounded-xl font-bold transition-colors">
                  Search
                </button>
             </div>
           </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 space-y-14">
        {/* Hero Banner */}
        <div className="relative bg-[#1e293b] rounded-[2.5rem] overflow-hidden shadow-2xl min-h-[340px] flex items-center group">
           {/* Decorative Background */}
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-[#1e293b] to-[#0f766e]/30 z-0"></div>
           
           <div className="relative z-10 p-8 md:p-14 max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-amber-400 mb-6 leading-[1.1] drop-shadow-sm">
                 Consult Certified Doctors <br/>
                 <span className="text-white italic font-sans font-light tracking-wide text-3xl md:text-5xl">Online - 24/7 Access</span>
              </h1>
              <p className="text-slate-300 text-lg md:text-xl mb-10 flex items-center flex-wrap gap-3">
                 Free Follow-Ups <span className="w-1.5 h-1.5 bg-slate-500 rounded-full"></span> Starting at just <span className="text-amber-400 font-bold text-2xl">₹199</span>
              </p>
              
              <div className="flex flex-wrap gap-6 md:gap-8 mb-4 text-white/90">
                 <div className="flex items-center gap-2 text-sm font-bold tracking-wide">
                    <ShieldCheck className="text-emerald-400" size={20} />
                    100% Private
                 </div>
                 <div className="flex items-center gap-2 text-sm font-bold tracking-wide">
                    <Users className="text-emerald-400" size={20} />
                    50K+ Consultations
                 </div>
                 <div className="flex items-center gap-2 text-sm font-bold tracking-wide">
                    <Award className="text-emerald-400" size={20} />
                    40+ Doctors
                 </div>
              </div>
           </div>
           
           {/* Right Side Image */}
           <div className="absolute -right-20 top-0 h-full w-2/3 md:w-1/2 bg-[url('https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 mask-image-gradient mix-blend-overlay group-hover:scale-105 transition-transform duration-1000"></div>
        </div>

        {/* TRUST & SECURITY SECTION (New) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4 text-emerald-600">
                    <ShieldCheck size={28} strokeWidth={2.5} />
                    <h3 className="text-xl font-bold text-slate-900">Enterprise Grade Security</h3>
                </div>
                <p className="text-slate-500 leading-relaxed mb-6">
                    Your health data is protected with 256-bit AES encryption. We are fully HIPAA and GDPR compliant, ensuring your medical history remains 100% confidential.
                </p>
                <div className="flex gap-4">
                    <span className="bg-slate-50 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 border border-slate-200">HIPAA Compliant</span>
                    <span className="bg-slate-50 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 border border-slate-200">ISO 27001</span>
                    <span className="bg-slate-50 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 border border-slate-200">GDPR Ready</span>
                </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4 text-blue-600">
                    <Building2 size={28} strokeWidth={2.5} />
                    <h3 className="text-xl font-bold text-slate-900">Our Medical Partners</h3>
                </div>
                <p className="text-slate-500 leading-relaxed mb-6">
                    We collaborate with top-tier hospital networks and labs to bring you the best care possible.
                </p>
                <div className="flex items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all">
                   <div className="text-xl font-serif font-bold text-slate-800">Apollo</div>
                   <div className="text-xl font-serif font-bold text-slate-800">Max</div>
                   <div className="text-xl font-serif font-bold text-slate-800">Fortis</div>
                   <div className="text-xl font-serif font-bold text-slate-800">Aster</div>
                </div>
            </div>
        </div>

        {/* Top Concerns */}
        <div>
           <div className="flex justify-between items-end mb-8">
             <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Top Concerns</h2>
             <button onClick={() => onNavigate('consultation')} className="text-[#0f766e] font-semibold text-sm hover:underline">View All Specialties</button>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((cat, idx) => (
                 <div 
                    key={idx} 
                    onClick={() => onNavigate('consultation')}
                    className="flex flex-col items-center gap-4 cursor-pointer group"
                 >
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 group-hover:shadow-xl group-hover:border-[#0f766e]/30 transition-all duration-300 relative bg-white">
                       <img 
                          src={cat.img} 
                          alt={cat.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                       />
                    </div>
                    <h3 className="font-bold text-slate-700 group-hover:text-[#0f766e] transition-colors text-center text-lg leading-tight px-2">
                       {cat.title}
                    </h3>
                 </div>
              ))}
           </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-br from-[#0f766e]/5 to-blue-50/50 rounded-[2.5rem] p-8 md:p-12 border border-[#0f766e]/10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-10 text-center">Benefits of Online Doctor Consultation</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {benefits.map((benefit, i) => (
                    <div key={i} className="flex gap-4 items-start">
                        <div className="bg-white text-[#0f766e] p-3 rounded-2xl shadow-sm border border-emerald-100 flex-shrink-0">
                            <benefit.icon size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-lg mb-1">{benefit.title}</h3>
                            <p className="text-slate-500 leading-snug">{benefit.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Testimonials Section */}
        <div className="py-8 border-t border-slate-100">
          <div className="flex items-center gap-3 mb-8">
             <Quote className="text-[#0f766e] fill-current opacity-20 transform -scale-x-100" size={48} />
             <h2 className="text-2xl md:text-3xl font-bold text-slate-800">See What Our Customers Have to Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {testimonials.map((t, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow flex flex-col h-full relative">
                   <div className="absolute top-6 right-6 text-slate-200">
                      <Quote size={24} fill="currentColor" />
                   </div>
                   <h3 className="font-bold text-lg text-slate-800 mb-1">{t.name}</h3>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-4">{t.location}</p>
                   <p className="text-slate-600 text-sm leading-relaxed flex-1">"{t.text}"</p>
                </div>
             ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="py-4">
           {faqs.map((faq, index) => (
              <div key={index} className="mb-4 bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                 <button 
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                 >
                    <div className="flex items-center gap-3">
                       <CheckCircle2 className={`flex-shrink-0 transition-colors ${openFaqIndex === index ? 'text-[#0f766e]' : 'text-slate-400'}`} size={24} />
                       <span className="font-bold text-slate-800 text-lg">{faq.question}</span>
                    </div>
                    <ChevronDown className={`text-slate-400 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : ''}`} />
                 </button>
                 
                 <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaqIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="p-6 pt-0 text-slate-600 leading-relaxed whitespace-pre-line pl-14">
                       {faq.answer}
                    </div>
                 </div>
              </div>
           ))}
        </div>

        {/* Full Width CTA Button */}
        <div className="mt-8 pb-8 sticky bottom-4 z-10">
          <button 
              onClick={() => onNavigate('consultation')}
              className="w-full bg-[#0f766e] hover:bg-[#0d9488] text-white text-xl font-bold py-5 rounded-2xl shadow-xl shadow-[#0f766e]/30 transition-all hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-3 backdrop-blur-sm"
          >
              Book Consultation Now
              <ChevronRight size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
