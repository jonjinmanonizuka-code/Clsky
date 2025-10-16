
import React from 'react';

interface WeatherIconProps {
  condition: string;
  className?: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = 'w-16 h-16' }) => {
  const getIcon = () => {
    const lowerCaseCondition = condition.toLowerCase();
    if (lowerCaseCondition.includes('แดด') || lowerCaseCondition.includes('แจ่มใส')) {
      return ( // Sun
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      );
    }
    if (lowerCaseCondition.includes('เมฆ')) {
      return ( // Cloud
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
        </svg>
      );
    }
    if (lowerCaseCondition.includes('ฝน')) {
      return ( // Rain
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M22 17a5 5 0 0 0-5-5h-1.26a8 8 0 1 0-11.48 0H5a5 5 0 0 0 0 10h12a5 5 0 0 0 5-5z"></path>
          <path d="M8 17v1"></path><path d="M12 17v3"></path><path d="M16 17v2"></path>
        </svg>
      );
    }
    if (lowerCaseCondition.includes('พายุ') || lowerCaseCondition.includes('ฟ้าคะนอง')) {
      return ( // Thunderstorm
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M21 16.923a5 5 0 0 0-5-5h-1.26a8 8 0 1 0-11.48 0H5a5 5 0 0 0 0 10h12a5 5 0 0 0 4-8.077z"></path>
          <polyline points="13 11 9 17 15 17 11 23"></polyline>
        </svg>
      );
    }
     if (lowerCaseCondition.includes('หิมะ')) {
      return ( // Snow
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M20 17.58A5 5 0 0 0 15 8h-1.26a8 8 0 1 0-11.48 0H3a5 5 0 0 0 0 10h17z"></path>
          <path d="M8 15h.01"></path><path d="M8 19h.01"></path><path d="M12 17h.01"></path>
          <path d="M12 21h.01"></path><path d="M16 15h.01"></path><path d="M16 19h.01"></path>
        </svg>
      );
    }
    return ( // Default: Haze
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M5.2 6.2l1.4 1.4"></path><path d="M2 12h2"></path>
        <path d="M17.4 7.6l1.4-1.4"></path><path d="M20 12h2"></path>
        <path d="M6.6 16.4l-1.4 1.4"></path><path d="M11 12h2"></path>
        <path d="M18.8 17.8l-1.4-1.4"></path><path d="M3 18h18"></path>
        <path d="M3 21h18"></path>
      </svg>
    );
  };

  return getIcon();
};

export default WeatherIcon;
