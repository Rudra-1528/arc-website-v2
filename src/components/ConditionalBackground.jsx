import React from 'react';
import { useLocation } from 'react-router-dom';
import BackgroundBeams from './BackgroundBeams';

const ConditionalBackground = ({ isDark }) => {
  const location = useLocation();
  
  // Logic: If path is '/' (Home), do NOT show. 
  // Also only show if Dark Mode is active.
  if (location.pathname === '/') {
    return null;
  }

  return isDark ? <BackgroundBeams /> : null;
};

export default ConditionalBackground;