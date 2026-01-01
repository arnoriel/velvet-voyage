import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Clock, X } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import data from '../data.json'; // Import data dummy
import PaymentModal from '../components/modals/PaymentModal';

const Home = () => {
  const [selectedDest, setSelectedDest] = useState(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  return (
    <div className="bg-brand-dark text-brand-light min-h-screen">
      <Navbar />
      
      {/* Hero Section (Sama seperti sebelumnya, lanjut ke bawahnya...) */}
      <section className="h-[80vh] relative flex items-center justify-center overflow-hidden">
        <img src={data.destinations[0].image} className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="relative z-10 text-center">
            <h1 className="text-6xl font-serif italic mb-4 text-brand-gold">Velvet Voyage</h1>
            <p className="tracking-[0.5em] uppercase text-sm">Bespoke Luxury Travel</p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{opacity:0, x:-20}} whileInView={{opacity:1, x:0}}>
          <h2 className="text-brand-gold font-serif text-4xl mb-6 italic">Crafting Memories in Gold.</h2>
          <p className="text-gray-400 leading-loose">
            Sejak tahun 2010, Velvet Voyage telah melayani lebih dari 10.000 traveler kelas atas. 
            Kami bukan sekadar agen perjalanan; kami adalah pengatur gaya hidup yang memastikan 
            setiap langkah perjalanan Anda penuh dengan kemewahan dan privasi.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-64 bg-gray-800 rounded-lg overflow-hidden mt-8"><img src={data.gallery[0]} className="h-full w-full object-cover" /></div>
          <div className="h-64 bg-gray-800 rounded-lg overflow-hidden"><img src={data.gallery[1]} className="h-full w-full object-cover" /></div>
        </div>
      </section>

      {/* DESTINATION & PACKAGES SECTION */}
      <section className="py-20 bg-brand-surface">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-serif">Exclusive Destinations</h2>
            <div className="h-1 w-20 bg-brand-gold mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {data.destinations.map((dest) => (
              <motion.div 
                key={dest.id}
                whileHover={{y: -10}}
                className="bg-brand-dark rounded-2xl overflow-hidden border border-white/5 cursor-pointer"
                onClick={() => setSelectedDest(dest)}
              >
                <div className="h-64 overflow-hidden">
                  <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="text-brand-gold text-xs uppercase tracking-widest">{dest.category}</span>
                  <h3 className="text-2xl font-serif mt-2">{dest.name}</h3>
                  <p className="text-gray-500 text-sm mt-3 line-clamp-2">{dest.description}</p>
                  <button className="mt-6 text-brand-gold text-sm border-b border-brand-gold pb-1">View Itinerary</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-20 px-6 container mx-auto">
        <h2 className="text-center text-3xl font-serif mb-12 italic">Visual Stories</h2>
        <div className="columns-2 md:columns-4 gap-4 space-y-4">
          {data.gallery.map((img, i) => (
            <img key={i} src={img} className="rounded-xl grayscale hover:grayscale-0 transition duration-500 cursor-crosshair" />
          ))}
        </div>
      </section>

      {/* MODAL DETAIL PAKET & ITINERARY */}
      <AnimatePresence>
        {selectedDest && (
          <motion.div 
            initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          >
            <motion.div 
              initial={{scale: 0.9, y: 50}} animate={{scale: 1, y: 0}}
              className="bg-brand-surface w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative"
            >
              <button onClick={() => setSelectedDest(null)} className="absolute top-6 right-6 z-10 text-white bg-black/20 p-2 rounded-full hover:bg-white/10">
                <X size={24} />
              </button>

              <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img src={selectedDest.image} className="w-full h-full object-cover" />
              </div>

              <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
                <h2 className="text-4xl font-serif text-brand-gold mb-2">{selectedDest.name}</h2>
                <div className="flex gap-4 text-xs text-gray-400 mb-8 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Clock size={14}/> {selectedDest.packages[0].duration}</span>
                  <span className="flex items-center gap-1"><MapPin size={14}/> All Inclusive</span>
                </div>

                <div className="mb-8">
                  <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                    <Calendar className="text-brand-gold" size={18} /> Travel Itinerary
                  </h4>
                  <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-brand-gold/30">
                    {selectedDest.packages[0].itinerary.map((item, idx) => (
                      <div key={idx} className="relative pl-8">
                        <div className="absolute left-0 top-1 w-6 h-6 bg-brand-dark border border-brand-gold rounded-full flex items-center justify-center text-[10px] text-brand-gold font-bold">
                          {item.day}
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed">{item.activity}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-brand-dark p-6 rounded-2xl flex justify-between items-center border border-white/5">
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Starting From</p>
                    <p className="text-2xl font-serif text-white">${selectedDest.packages[0].price} <span className="text-sm text-gray-500">/ pax</span></p>
                  </div>
                  <button 
                    onClick={() => setIsPaymentOpen(true)} // Buka modal payment
                    className="bg-brand-gold text-brand-dark px-8 py-3 rounded-full font-bold hover:scale-105 transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* RENDER PAYMENT MODAL */}
      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => {
          setIsPaymentOpen(false);
          setSelectedDest(null); // Tutup itinerary juga jika sukses
        }}
        itemData={selectedDest}
        type="Destination"
      />
    </div>
  );
};

export default Home;