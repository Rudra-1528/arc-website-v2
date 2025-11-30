import React from 'react';
import { motion } from 'framer-motion';

const BackgroundBeams = () => {
  // Create an array of 20 lines with random properties
  const lines = new Array(20).fill(null).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`, // Random horizontal position
    delay: Math.random() * 5,        // Random start delay
    duration: 3 + Math.random() * 5, // Random speed (3s to 8s)
    height: 100 + Math.random() * 200 // Random length of the beam
  }));

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* 1. Static Grid Lines (Optional - adds structure) */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(to right, #2A2F3A 1px, transparent 1px)', backgroundSize: '10% 100%' }}>
      </div>

      {/* 2. The Falling Red Beams */}
      {lines.map((line) => (
        <motion.div
          key={line.id}
          className="absolute top-[-20%] w-[1px] bg-gradient-to-b from-transparent via-arcRed to-transparent opacity-40"
          style={{
            left: line.left,
            height: `${line.height}px`,
          }}
          animate={{
            y: ['0vh', '120vh'], // Move from top to bottom
            opacity: [0, 1, 0]   // Fade in and out
          }}
          transition={{
            duration: line.duration,
            repeat: Infinity,
            ease: "linear",
            delay: line.delay,
          }}
        />
      ))}
      
      {/* 3. A subtle vignette to darken edges */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-arcDark/90"></div>
    </div>
  );
};

export default BackgroundBeams;