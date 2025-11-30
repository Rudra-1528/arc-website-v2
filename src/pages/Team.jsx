import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Mail, User } from 'lucide-react';

const Team = () => {
  // Define the new team structure with placeholders
  const teams = [
    {
      name: "Mentors",
      members: [
        { name: "Dr. Mentor Name", role: "Faculty, RRU", img: null },
        { name: "Industry Expert Name", role: "Trinnovate Lead", img: null },
        // Add more mentors here
      ]
    },
    {
      name: " From Trinnovate",
      members: [
        { name: "Employee Name 1", role: "Technical Lead", img: null },
        { name: "Employee Name 2", role: "Project Manager", img: null },
        // Add more Trinnovate staff here
      ]
    },
    {
      name: "Students (R&D Team)",
      members: [
        // Combined student list from before
        { name: "Krishna Patel", role: "SASET, RRU", img: null },
        { name: "Rudra Pratap Singh", role: "SASET, RRU", img: null },
        { name: "Siddhesh Sakle", role: "SITAICS, RRU", img: null },
        { name: "Arnav Verma", role: "SASET, RRU", img: null },
        { name: "Kavin.K.K", role: "SASET, RRU", img: null },
        { name: "Sharvil", role: "SISDIS, RRU", img: null },
        { name: "Garv Sri Malnir", role: "SASET, RRU", img: null },
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Meet the <span className="text-arcRed">Innovators</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            The brilliant minds driving ARC forward, from industry veterans to student researchers.
          </p>
        </div>

        {/* Team Sections */}
        {teams.map((section, sIndex) => (
          <div key={sIndex} className="mb-20">
            <h2 className="text-2xl font-bold mb-8 pl-4 border-l-4 border-arcRed flex items-center gap-3">
              {section.name}
              <div className="h-px flex-grow bg-white/10 ml-4"></div>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {section.members.map((member, mIndex) => (
                <motion.div 
                  key={mIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: mIndex * 0.1 }}
                  whileHover={{ y: -5, borderColor: 'rgba(193, 39, 45, 0.5)' }}
                  className="glass-panel p-6 text-center group border-2 border-transparent transition-all duration-300"
                >
                  {/* Image Placeholder Circle */}
                  <div className="w-24 h-24 mx-auto bg-slate-700/50 rounded-full mb-5 overflow-hidden border-2 border-white/10 group-hover:border-arcRed transition-all flex items-center justify-center">
                    {member.img ? (
                        <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                        <User size={40} className="text-slate-500 group-hover:text-arcRed transition-colors" />
                    )}
                  </div>
                  
                  <h3 className="font-bold text-lg text-white mb-1">{member.name}</h3>
                  <p className="text-arcRed text-sm font-medium mb-5">{member.role}</p>
                  
                  {/* Social Icons (Hidden by default, show on hover) */}
                  <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <Github size={18} className="text-slate-400 hover:text-white cursor-pointer transition-colors" />
                    <Linkedin size={18} className="text-slate-400 hover:text-blue-400 cursor-pointer transition-colors" />
                    <Mail size={18} className="text-slate-400 hover:text-arcRed cursor-pointer transition-colors" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Team;