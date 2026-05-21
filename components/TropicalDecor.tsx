import { motion } from 'motion/react';

interface TropicalDecorProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: 'sm' | 'md' | 'lg';
}

export function TropicalDecor({ position = 'top-left', size = 'md' }: TropicalDecorProps) {
  const positionClasses = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 rotate-90',
    'bottom-left': 'bottom-0 left-0 -rotate-90',
    'bottom-right': 'bottom-0 right-0 rotate-180',
  };

  const sizeClasses = {
    'sm': 'w-24 h-24',
    'md': 'w-40 h-40',
    'lg': 'w-56 h-56',
  };

  return (
    <div
      className={`absolute ${positionClasses[position]} ${sizeClasses[size]} opacity-10 pointer-events-none`}
    >
      {/* Tropical leaf SVG - static for better performance */}
      <svg viewBox="0 0 200 200" className="w-full h-full text-lime-primary">
        <path
          fill="currentColor"
          d="M100,10 Q130,40 140,80 Q145,110 130,140 L120,160 Q115,140 110,120 Q105,100 100,80 Q95,60 90,40 Q85,20 100,10 Z M100,10 Q70,40 60,80 Q55,110 70,140 L80,160 Q85,140 90,120 Q95,100 100,80 Q105,60 110,40 Q115,20 100,10 Z"
          opacity="0.7"
        />
        <path
          fill="currentColor"
          d="M100,80 Q120,90 140,110 Q155,125 160,145 L145,155 Q135,140 125,130 Q115,120 105,115 Q100,112 100,80 Z M100,80 Q80,90 60,110 Q45,125 40,145 L55,155 Q65,140 75,130 Q85,120 95,115 Q100,112 100,80 Z"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}

export function VineDecor({ side = 'left' }: { side?: 'left' | 'right' }) {
  return (
    <div
      className={`absolute top-0 ${side === 'left' ? 'left-0' : 'right-0'} w-16 h-full opacity-10 pointer-events-none`}
    >
      <svg viewBox="0 0 100 400" className="w-full h-full text-turquoise-light" preserveAspectRatio="none">
        <path
          d={side === 'left' 
            ? "M20,0 Q30,50 25,100 Q20,150 30,200 Q35,250 25,300 Q20,350 30,400"
            : "M80,0 Q70,50 75,100 Q80,150 70,200 Q65,250 75,300 Q80,350 70,400"
          }
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.3"
        />
        {/* Leaves along the vine */}
        {[50, 150, 250, 350].map((y, i) => (
          <ellipse
            key={i}
            cx={side === 'left' ? 25 : 75}
            cy={y}
            rx="12"
            ry="20"
            fill="currentColor"
            opacity="0.4"
          />
        ))}
      </svg>
    </div>
  );
}

// Lightweight particle effects - reduced from 8 to 3 particles
export function JungleParticles() {
  const particles = [
    { id: 0, left: 20, delay: 0, duration: 20, size: 3 },
    { id: 1, left: 60, delay: 2, duration: 25, size: 2 },
    { id: 2, left: 85, delay: 4, duration: 22, size: 4 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-lime-primary/10"
          style={{
            left: `${particle.left}%`,
            top: '-10%',
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: ['0vh', '110vh'],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}