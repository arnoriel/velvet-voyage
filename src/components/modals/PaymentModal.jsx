import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, ShieldCheck, CheckCircle2, Loader2 } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, itemData, type }) => {
  const [step, setStep] = useState('input'); // input, loading, success
  const [cardNumber, setCardNumber] = useState('');

  // Reset step saat modal dibuka kembali
  useEffect(() => {
    if (isOpen) {
      setStep('input');
      setCardNumber('');
    }
  }, [isOpen]);

  const handlePayment = (e) => {
    e.preventDefault();
    setStep('loading');
    setTimeout(() => setStep('success'), 2500); // Simulasi loading 2.5 detik
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
      >
        <motion.div 
          initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
          className="bg-brand-surface w-full max-w-md rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl relative"
        >
          <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition">
            <X size={20} />
          </button>

          <div className="p-8">
            {step === 'input' && (
              <form onSubmit={handlePayment}>
                <div className="mb-8">
                  <h3 className="text-2xl font-serif text-brand-gold mb-2">Secure Payment</h3>
                  <p className="text-gray-400 text-sm">Review your {type} details and complete the transaction.</p>
                </div>

                <div className="bg-brand-dark/50 p-4 rounded-2xl mb-8 border border-white/5">
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Booking for</p>
                  <p className="text-lg font-serif">{itemData.name || itemData.airline}</p>
                  <div className="flex justify-between items-end mt-4">
                    <span className="text-brand-gold font-bold text-xl">${itemData.price || itemData.packages[0].price}</span>
                    <span className="text-[10px] text-gray-500 italic">Incl. Luxury Taxes</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 ml-2">Card Number</label>
                    <div className="relative mt-1">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold" size={18} />
                      <input 
                        required
                        type="text"
                        placeholder="4444 0000 1111 2222"
                        className="w-full bg-brand-dark border border-white/10 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-brand-gold transition"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                        maxLength="19"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 ml-2">Expiry</label>
                      <input required type="text" placeholder="MM/YY" className="w-full bg-brand-dark border border-white/10 rounded-xl py-3 px-4 mt-1 outline-none focus:border-brand-gold transition" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 ml-2">CVC</label>
                      <input required type="password" placeholder="***" className="w-full bg-brand-dark border border-white/10 rounded-xl py-3 px-4 mt-1 outline-none focus:border-brand-gold transition" />
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full bg-brand-gold text-brand-dark font-black py-4 rounded-xl mt-8 flex items-center justify-center gap-2 hover:bg-white transition-all">
                  <ShieldCheck size={18} /> PAY NOW
                </button>
                <p className="text-[9px] text-center text-gray-600 mt-4 uppercase tracking-tighter">Encrypted by Velvet Secure-Shield 256-bit</p>
              </form>
            )}

            {step === 'loading' && (
              <div className="py-20 flex flex-col items-center justify-center text-center">
                <Loader2 className="text-brand-gold animate-spin mb-6" size={48} />
                <h3 className="text-xl font-serif mb-2">Processing Luxury Voyage</h3>
                <p className="text-gray-500 text-sm">Authorizing with your financial institution...</p>
              </div>
            )}

            {step === 'success' && (
              <div className="py-10 text-center">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="text-green-500" size={40} />
                </div>
                <h3 className="text-3xl font-serif text-white mb-2">Payment Confirmed</h3>
                <p className="text-gray-400 text-sm mb-8">Your bespoke journey has been reserved. E-ticket and itinerary sent to your concierge email.</p>
                <button 
                  onClick={onClose}
                  className="w-full bg-white text-brand-dark font-bold py-4 rounded-xl hover:bg-brand-gold transition-all"
                >
                  VIEW DASHBOARD
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PaymentModal;