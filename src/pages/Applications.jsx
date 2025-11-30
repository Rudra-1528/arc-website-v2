import React from 'react';
import { motion } from 'framer-motion';
import { Anchor, Shield, Cpu, Search, Radio, Wrench } from 'lucide-react';

const Applications = () => {
  const apps = [
    {
      title: "Drone Pilot Training",
      icon: Radio,
      desc: "Professional training and simulation for advanced UAV flight operations.",
      details: "Mastering flight dynamics, payload management, and mission planning."
    },
    {
      title: "Assembly & Manufacturing",
      icon: Wrench,
      desc: "Precision engineering and component integration for custom drone solutions.",
      details: "PCB design, frame construction, and propulsion system calibration."
    },
    {
      title: "Digital Forensics",
      icon: Search,
      desc: "Extracting and analyzing data from captured or crashed drones.",
      details: "Flight log analysis, memory dump extraction, and cyber-security auditing."
    },
    {
      title: "R & D",
      icon: Cpu,
      desc: "Pushing the boundaries of autonomous systems and AI integration.",
      details: "Swarm technology, obstacle avoidance algorithms, and battery optimization."
    },
    {
      title: "Drone Architecture",
      icon: Anchor,
      desc: "Developing robust frameworks for modern drone integrations.",
      details: "Scalable architecture for defense and surveillance applications."
    },
    {
      title: "Counter-Drone Systems",
      icon: Shield,
      desc: "Detection and neutralization of rogue drone threats.",
      details: "Signal jamming, spoofing, and kinetic interception technologies."
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Our <span className="text-arcRed">Applications</span>
          </motion.h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Applying theoretical robotics to real-world defense and industrial challenges.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {apps.map((app, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-panel p-8 group cursor-pointer"
            >
              <div className="w-14 h-14 bg-arcRed/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-arcRed group-hover:text-white transition-colors duration-300">
                <app.icon size={28} className="text-arcRed group-hover:text-white transition-colors" />
              </div>
              
              <h3 className="text-xl font-bold mb-3 group-hover:text-arcRed transition-colors">{app.title}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{app.desc}</p>
              
              <div className="h-px w-full bg-white/5 my-4 group-hover:bg-arcRed/20 transition-colors" />
              
              <p className="text-xs text-slate-500 font-medium">
                Focus: <span className="text-slate-300">{app.details}</span>
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Applications;