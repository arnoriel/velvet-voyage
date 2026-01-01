import React from 'react';
import Navbar from '../components/layout/Navbar';
import { Camera, Anchor, Mountain, Music } from 'lucide-react';
import { motion } from 'framer-motion';

const Experiences = () => {
  const activities = [
    { 
      title: "Private Yacht Gala", 
      desc: "Dinner under the stars in Monaco.", 
      icon: Anchor, 
      img: "https://www.shouf.io/cdn/shop/files/img10_268e841f-2511-4814-b916-d7248ab5010a.jpg?v=1702392725" 
    },
    { 
      title: "Safari Photography", 
      desc: "Close encounters with the Big Five.", 
      icon: Camera, 
      img: "https://cdn.tourradar.com/s3/content-pages/465/1200x630/Irc6cA.jpeg" 
    },
    { 
      title: "Alps Expedition", 
      desc: "Heli-skiing in the Swiss Alps.", 
      icon: Mountain, 
      img: "https://www.theuiaa.org/wp-content/uploads/2023/10/members_web_banner.jpg" 
    },
    { 
      title: "Opera Night", 
      desc: "Private box at La Scala, Milan.", 
      icon: Music, 
      img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop" 
    }
  ];

  return (
    <div className="bg-brand-dark min-h-screen text-white pt-32 pb-20">
      <Navbar />
      <div className="container mx-auto px-6">
        <header className="max-w-3xl mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-6xl font-serif mb-6 italic">Curated <span className="text-brand-gold">Moments</span></h1>
            <p className="text-gray-400 text-lg">Beyond travel, we create stories that last a lifetime. Explore our signature collection of private events and adventures.</p>
          </motion.div>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {activities.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 0.98 }}
              className="group relative h-[500px] rounded-[2.5rem] overflow-hidden border border-white/5"
            >
              <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <item.icon className="text-brand-gold mb-4" size={32} />
                <h3 className="text-3xl font-serif mb-2">{item.title}</h3>
                <p className="text-gray-300 mb-6">{item.desc}</p>
                <button className="px-6 py-2 border border-white/30 rounded-full hover:bg-white hover:text-brand-dark transition uppercase text-[10px] tracking-[0.2em] font-bold">Inquire Now</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experiences;