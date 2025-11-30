import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight } from 'lucide-react';

const News = () => {
  const newsItems = [
    {
      id: 1,
      date: "Nov 15, 2025",
      category: "Achievement",
      title: "ARC Wins National Defence Hackathon",
      desc: "Our student team secured 1st place for the 'Anti-Drone Swarm' solution, competing against 50+ institutes.",
      image: null // You can add image URLs here later
    },
    {
      id: 2,
      date: "Oct 10, 2025",
      category: "R&D Update",
      title: "Nano Drone Prototype V2 Testing",
      desc: "Successful field trials of the new surveillance nano-drone at the Lavad campus. improved battery life by 40%.",
      image: null
    },
    {
      id: 3,
      date: "Sep 05, 2025",
      category: "Partnership",
      title: "Official MoU with Trinnovate",
      desc: "ARC solidifies its partnership with Trinnovate to bridge the gap between academic research and industrial application.",
      image: null
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Latest <span className="text-arcRed">Updates</span></h1>
          <p className="text-slate-400">Tracking our journey and milestones.</p>
        </div>

        <div className="space-y-8">
          {newsItems.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-6 md:p-8 flex flex-col md:flex-row gap-6 group hover:border-arcRed/30 transition-all"
            >
              {/* Date Column */}
              <div className="md:w-32 shrink-0 flex flex-col border-l-2 border-arcRed/20 pl-4 py-1">
                <span className="text-2xl font-bold text-white">{item.date.split(' ')[1].replace(',','')}</span>
                <span className="text-sm text-arcRed uppercase font-bold">{item.date.split(' ')[0]}</span>
                <span className="text-xs text-slate-500 mt-1">{item.date.split(' ')[2]}</span>
              </div>

              {/* Content */}
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-2">
                  <Tag size={14} className="text-arcRed" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.category}</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-arcRed transition-colors">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                
                <button className="mt-4 text-sm font-bold text-white flex items-center gap-2 hover:gap-3 transition-all">
                  Read Full Story <ArrowRight size={16} className="text-arcRed"/>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default News;