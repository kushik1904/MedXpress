
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      aria-label="MediXpress Logo"
    >
      <defs>
        <linearGradient id="greenGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Dark Background to match photo */}
      <rect width="800" height="600" fill="#020412" rx="40" />

      {/* Icon Group */}
      <g transform="translate(400, 240) scale(1.6)">
        {/* Wings */}
        <path 
          d="M-80,-60 C-60,-75 -30,-75 0,-55 C30,-75 60,-75 80,-60 C70,-35 50,-45 10,-25 L0,-15 L-10,-25 C-50,-45 -70,-35 -80,-60 Z" 
          fill="url(#greenGradient)" 
        />
        
        {/* Staff */}
        <rect x="-3" y="-55" width="6" height="130" rx="3" fill="url(#greenGradient)" />
        <circle cx="0" cy="-60" r="6" fill="url(#greenGradient)" />

        {/* Snakes */}
        <path 
          d="M-5,50 Q-25,30 -5,0 Q15,-25 -5,-50" 
          stroke="url(#greenGradient)" 
          strokeWidth="5" 
          fill="none" 
          strokeLinecap="round" 
        />
        <path 
          d="M5,50 Q25,30 5,0 Q-15,-25 5,-50" 
          stroke="url(#greenGradient)" 
          strokeWidth="5" 
          fill="none" 
          strokeLinecap="round" 
        />

        {/* Wheat/Leaves - Left */}
        <g transform="translate(-45, 10) rotate(-10)">
           <path d="M0,0 Q-10,-5 -5,-15 Z" fill="#4ade80" />
           <path d="M-5,10 Q-15,5 -10,-5 Z" fill="#4ade80" />
           <path d="M-2,20 Q-12,15 -7,5 Z" fill="#4ade80" />
           <path d="M5,30 Q-5,25 0,15 Z" fill="#4ade80" />
           {/* Stem */}
           <path d="M5,35 Q-5,15 0,-15" stroke="url(#greenGradient)" strokeWidth="2" fill="none" />
        </g>

        {/* Wheat/Leaves - Right */}
        <g transform="translate(45, 10) rotate(10) scale(-1, 1)">
           <path d="M0,0 Q-10,-5 -5,-15 Z" fill="#4ade80" />
           <path d="M-5,10 Q-15,5 -10,-5 Z" fill="#4ade80" />
           <path d="M-2,20 Q-12,15 -7,5 Z" fill="#4ade80" />
           <path d="M5,30 Q-5,25 0,15 Z" fill="#4ade80" />
           {/* Stem */}
           <path d="M5,35 Q-5,15 0,-15" stroke="url(#greenGradient)" strokeWidth="2" fill="none" />
        </g>

        {/* Year 20 25 */}
        <text x="-50" y="5" fill="white" fontSize="14" fontFamily="serif" fontWeight="bold">20</text>
        <text x="50" y="5" fill="white" fontSize="14" fontFamily="serif" fontWeight="bold">25</text>
      </g>

      {/* Text MEDXPRESS */}
      <text x="400" y="440" textAnchor="middle" fill="white" fontSize="80" fontFamily="serif" fontWeight="bold" letterSpacing="4">
        MEDXPRESS
      </text>

      {/* Text CARE ON CALL */}
      <text x="400" y="500" textAnchor="middle" fill="#4ade80" fontSize="28" fontFamily="serif" fontWeight="bold" letterSpacing="6">
        CARE ON CALL
      </text>
    </svg>
  );
};

export default Logo;
