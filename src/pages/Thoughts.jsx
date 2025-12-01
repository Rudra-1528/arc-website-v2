import React from 'react';
import { motion } from 'framer-motion';
import { Send, Lightbulb, Upload, FileText } from 'lucide-react';

const Thoughts = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* LEFT: Submission Form */}
        <div>
          <h1 className="text-4xl font-bold mb-4">Student <span className="text-arcRed">Ideas</span></h1>
          <p className="text-slate-400 mb-8">
            Have a concept for a drone application or a new research topic? Share it with the ARC team.
          </p>

          <div className="glass-panel p-8">
            <form className="space-y-6">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-bold mb-2">Your Name</label>
                <input type="text" className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-arcRed focus:outline-none transition-colors" placeholder="e.g. Rudra Krishna" />
              </div>
              
              {/* Title Field */}
              <div>
                <label className="block text-sm font-bold mb-2">Idea Title</label>
                <input type="text" className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-arcRed focus:outline-none transition-colors" placeholder="e.g. Solar Powered Nano Drone" />
              </div>

              {/* Description Field */}
              <div>
                <label className="block text-sm font-bold mb-2">Description</label>
                <textarea rows="4" className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-arcRed focus:outline-none transition-colors" placeholder="Describe your idea..."></textarea>
              </div>

              {/* NEW: File Upload Section */}
              <div>
                <label className="block text-sm font-bold mb-2">Upload Report / Sketch (Optional)</label>
                <div className="relative border-2 border-dashed border-white/20 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-arcRed/50 hover:bg-white/5 transition-all cursor-pointer bg-black/20 group">
                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    
                    <div className="bg-white/10 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                        <Upload className="text-arcRed" size={24} />
                    </div>
                    <span className="text-sm text-slate-300 font-medium">Click to upload or drag and drop</span>
                    <span className="text-xs text-slate-500 mt-1">PDF, DOCX, JPG or PNG (Max 10MB)</span>
                </div>
              </div>

              {/* Submit Button */}
              <button type="button" className="w-full bg-arcRed hover:bg-red-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-arcRed/20">
                <Send size={18} /> Submit Idea
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT: Idea Wall (Mock Display) */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Lightbulb className="text-arcRed" /> Recent Submissions
          </h2>
          
          <div className="space-y-4">
            {/* Mock Idea 1 */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel p-6 border-l-4 border-l-purple-500">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">AI-based Swarm Rescue</h3>
                <span className="bg-purple-500/20 text-purple-400 text-[10px] font-bold px-2 py-1 rounded">NEW</span>
              </div>
              <p className="text-slate-400 text-sm mb-3">Using swarm logic to locate victims in landslide areas autonomously.</p>
              
              {/* Attachment Indicator */}
              <div className="flex items-center gap-2 text-xs text-slate-500 font-bold border-t border-white/5 pt-3 mt-3">
                 <span>By: Student A • 2 days ago</span>
                 <span className="flex-grow"></span>
                 <div className="flex items-center gap-1 text-slate-400">
                    <FileText size={12} /> <span>Report.pdf</span>
                 </div>
              </div>
            </motion.div>

            {/* Mock Idea 2 */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="glass-panel p-6 border-l-4 border-l-arcRed">
              <h3 className="font-bold text-lg mb-2">Underwater Drone Communication</h3>
              <p className="text-slate-400 text-sm mb-3">A new method using sonar pulses for short-range communication.</p>
              <div className="text-xs text-slate-500 font-bold mt-3 pt-3 border-t border-white/5">By: Student B • 5 days ago</div>
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Thoughts;