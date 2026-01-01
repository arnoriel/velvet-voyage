import React, { useState, useMemo } from 'react';
import Navbar from '../components/layout/Navbar';
import { PlaneTakeoff, PlaneLanding, Search, SlidersHorizontal } from 'lucide-react';
import data from '../data.json';
import { motion, AnimatePresence } from 'framer-motion';
import PaymentModal from '../components/modals/PaymentModal';

const FlightSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFlight, setSelectedFlight] = useState(null); // State baru
  const [isPaymentOpen, setIsPaymentOpen] = useState(false); // State baru

  // Logika Filter Pencarian
  const filteredFlights = useMemo(() => {
    return data.flights.filter(flight => 
      flight.airline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      flight.to.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="bg-brand-dark min-h-screen text-white pt-32 pb-20">
      <Navbar />
      
      <div className="container mx-auto px-6">
        {/* Header & Search Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-16 gap-8">
          <div className="w-full lg:w-1/2">
            <h1 className="text-5xl font-serif mb-4">Find Your Flight</h1>
            <p className="text-gray-400">Exclusive access to global premium cabins and private charters.</p>
          </div>

          <div className="w-full lg:w-1/2 relative">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-gold group-focus-within:scale-110 transition-transform" />
              <input 
                type="text"
                placeholder="Search by Airline or Destination (e.g. CDG, Emirates...)"
                className="w-full bg-brand-surface border border-white/10 rounded-2xl py-5 pl-16 pr-6 focus:border-brand-gold outline-none transition-all shadow-2xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-6">
          <p className="text-sm text-gray-400">Showing <span className="text-white font-bold">{filteredFlights.length}</span> luxury flights</p>
          <button className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold font-bold">
            <SlidersHorizontal size={16} /> Sort by Price
          </button>
        </div>

        {/* Flight List with Animation */}
        <div className="grid gap-6">
          <AnimatePresence mode='popLayout'>
            {filteredFlights.length > 0 ? (
              filteredFlights.map((flight) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={flight.id} 
                  className="bg-brand-surface border border-white/5 p-8 rounded-[2rem] flex flex-col lg:flex-row items-center justify-between hover:border-brand-gold/40 transition-all duration-500 group relative overflow-hidden"
                >
                  {/* Glass Decor */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-[80px] -z-0" />

                  {/* Airline Info */}
                  <div className="flex items-center gap-6 lg:w-1/4 z-10">
                    <div className="w-20 h-20 bg-white rounded-2xl p-4 flex items-center justify-center shadow-inner">
                      <img src={flight.logo} alt={flight.airline} className="w-full object-contain" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl">{flight.airline}</h4>
                      <span className="bg-brand-gold/10 text-brand-gold text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-tighter">
                        {flight.class}
                      </span>
                    </div>
                  </div>

                  {/* Journey Path */}
                  <div className="flex items-center gap-10 my-10 lg:my-0 flex-1 justify-center z-10">
                    <div className="text-center">
                      <p className="text-3xl font-serif">{flight.time}</p>
                      <p className="text-gray-500 font-bold mt-1 tracking-widest">{flight.from}</p>
                    </div>
                    
                    <div className="flex flex-col items-center min-w-[200px]">
                      <p className="text-[10px] text-gray-500 mb-2 uppercase tracking-widest font-bold">{flight.duration}</p>
                      <div className="w-full h-[2px] bg-white/10 relative">
                        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-brand-gold" />
                        <div className="absolute top-1/2 -translate-y-1/2 right-0 w-2 h-2 rounded-full bg-brand-gold" />
                        <PlaneTakeoff size={18} className="absolute -top-4 left-1/2 -translate-x-1/2 text-brand-gold motion-safe:animate-pulse" />
                      </div>
                      <p className="text-[10px] text-brand-gold mt-3 font-bold tracking-[0.3em]">NON-STOP</p>
                    </div>

                    <div className="text-center">
                      <p className="text-3xl font-serif text-brand-gold">Arrive</p>
                      <p className="text-gray-500 font-bold mt-1 tracking-widest">{flight.to}</p>
                    </div>
                  </div>

                  {/* Price Action */}
                  <div className="text-center lg:text-right lg:w-1/4 z-10">
                    <p className="text-3xl font-serif text-white mb-4">${flight.price}</p>
                    <button 
                      onClick={() => {
                        setSelectedFlight(flight);
                        setIsPaymentOpen(true);
                      }}
                      className="w-full lg:w-auto bg-brand-gold text-brand-dark px-12 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white hover:scale-105 transition-all"
                    >
                      Reserve
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="py-20 text-center bg-brand-surface rounded-3xl border border-dashed border-white/10">
                <p className="text-gray-400 font-serif text-2xl italic">No matching luxury flights found for "{searchQuery}"</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {/* RENDER PAYMENT MODAL */}
      <AnimatePresence>
        {isPaymentOpen && (
          <PaymentModal 
            isOpen={isPaymentOpen}
            onClose={() => setIsPaymentOpen(false)}
            itemData={selectedFlight}
            type="Flight"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default FlightSearch;