/**
 * Optimized background component that replaces heavy animated blur effects
 * with lightweight static gradients for better performance
 */

interface OptimizedBackgroundProps {
  variant?: 'turquoise' | 'orange' | 'lime' | 'mixed';
  opacity?: number;
}

export function OptimizedBackground({ variant = 'mixed', opacity = 0.3 }: OptimizedBackgroundProps) {
  const backgrounds = {
    turquoise: 'radial-gradient(circle at 30% 30%, rgba(26, 184, 168, 0.25) 0%, rgba(45, 95, 93, 0.15) 40%, transparent 70%)',
    orange: 'radial-gradient(circle at 70% 70%, rgba(231, 118, 56, 0.25) 0%, rgba(168, 196, 64, 0.15) 40%, transparent 70%)',
    lime: 'radial-gradient(circle at 50% 50%, rgba(168, 196, 64, 0.25) 0%, rgba(26, 184, 168, 0.15) 40%, transparent 70%)',
    mixed: `
      radial-gradient(circle at 20% 30%, rgba(26, 184, 168, 0.2) 0%, transparent 50%),
      radial-gradient(circle at 80% 70%, rgba(231, 118, 56, 0.15) 0%, transparent 50%)
    `
  };

  return (
    <>
      {/* Static gradient background - much more performant than animated blur-3xl */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: backgrounds[variant],
          opacity,
          filter: 'blur(60px)',
          willChange: 'auto'
        }}
      />
    </>
  );
}
