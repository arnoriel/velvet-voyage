import React from 'react';
import Navbar from '../components/layout/Navbar';
import { ShieldCheck, Heart, Zap, Coffee } from 'lucide-react';
import { motion } from 'framer-motion';

const Concierge = () => {
  const services = [
    { title: "Personal Security", icon: ShieldCheck, desc: "Elite protection for high-profile clients." },
    { title: "Wellness & Spa", icon: Heart, desc: "In-suite holistic treatments and therapy." },
    { title: "VIP Access", icon: Zap, desc: "Table bookings at sold-out Michelin restaurants." },
    { title: "Personal Shopper", icon: Coffee, desc: "Private boutique sessions and rare finds." }
  ];

  return (
    <div className="bg-brand-dark min-h-screen text-white pt-32">
      <Navbar />
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2"
          >
            <h4 className="text-brand-gold font-bold tracking-[0.3em] uppercase mb-4">Elite Membership</h4>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Your Personal <br/><span className="italic">Gateway to the World</span></h1>
            <p className="text-gray-400 mb-10 text-lg leading-relaxed">
              Layanan Concierge Velvet bukan sekadar asisten; kami adalah kunci Anda untuk membuka pintu-pintu yang tertutup bagi orang lain. Dari reservasi darurat hingga pengiriman jet pribadi dalam hitungan jam.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {services.map((s, i) => (
                <div key={i} className="border-l border-brand-gold/30 pl-6">
                  <s.icon className="text-brand-gold mb-3" size={20} />
                  <h5 className="font-bold mb-1">{s.title}</h5>
                  <p className="text-xs text-gray-500">{s.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 h-[600px]">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop" 
                alt="Concierge Service" 
                className="w-full h-full object-cover" 
              />
            </div>
            {/* Dekorasi Cahaya di belakang gambar */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-gold/20 blur-[100px] rounded-full" />
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-500/10 blur-[80px] rounded-full" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Concierge;