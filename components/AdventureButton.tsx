import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

interface AdventureButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  showIcon?: boolean;
}

export function AdventureButton({ onClick, children, className = '', showIcon = true }: AdventureButtonProps) {
  return (
   <motion.button
  onClick={onClick}
  className={`relative px-6 py-3 text-white rounded-xl overflow-hidden group transition-shadow ${className}`}
  whileHover={{
    scale: 1.03,
    boxShadow: "0 20px 40px rgba(168,196,64,0.4)",
  }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
  style={{
    background: "linear-gradient(135deg, #a8c440 0%, #6e9c1a 100%)",
    color: "#fff",
    boxShadow: "0 8px 28px rgba(168,196,64,0.35)",
    letterSpacing: "0.1em",
  }}
>
  {/* Content only */}
  <span className="relative z-10 flex items-center gap-2 justify-center drop-shadow-md">
    {showIcon && (
      <Calendar className="w-5 h-5 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
    )}
    {children}
  </span>

  {/* Border glow only (no background tint) */}
  <motion.div
    className="absolute inset-0 rounded-xl ring-2 ring-[#a8c440]/40 group-hover:ring-[#a8c440]/80"
    animate={{
      boxShadow: [
        "0 0 0 0 rgba(168,196,64,0.4)",
        "0 0 0 4px rgba(168,196,64,0.1)",
        "0 0 0 0 rgba(168,196,64,0.4)",
      ],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
</motion.button>
  );
}
