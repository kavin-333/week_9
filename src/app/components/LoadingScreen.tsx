import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoadingComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated RGB Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 animate-[spin_10s_linear_infinite]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-500 animate-[spin_15s_linear_infinite_reverse]" />
      </div>

      {/* 3D Rotating Cube */}
      <div className="relative" style={{ perspective: '1000px' }}>
        <motion.div
          className="w-32 h-32 relative"
          style={{
            transformStyle: 'preserve-3d',
          }}
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {/* Cube faces */}
          <div className="absolute w-32 h-32 bg-gradient-to-br from-purple-500/40 to-pink-500/40 border-2 border-purple-400" style={{ transform: 'translateZ(64px)' }} />
          <div className="absolute w-32 h-32 bg-gradient-to-br from-blue-500/40 to-cyan-500/40 border-2 border-blue-400" style={{ transform: 'rotateY(180deg) translateZ(64px)' }} />
          <div className="absolute w-32 h-32 bg-gradient-to-br from-pink-500/40 to-purple-500/40 border-2 border-pink-400" style={{ transform: 'rotateY(90deg) translateZ(64px)' }} />
          <div className="absolute w-32 h-32 bg-gradient-to-br from-cyan-500/40 to-blue-500/40 border-2 border-cyan-400" style={{ transform: 'rotateY(-90deg) translateZ(64px)' }} />
          <div className="absolute w-32 h-32 bg-gradient-to-br from-purple-500/40 to-cyan-500/40 border-2 border-purple-400" style={{ transform: 'rotateX(90deg) translateZ(64px)' }} />
          <div className="absolute w-32 h-32 bg-gradient-to-br from-pink-500/40 to-blue-500/40 border-2 border-pink-400" style={{ transform: 'rotateX(-90deg) translateZ(64px)' }} />
        </motion.div>
      </div>

      {/* Logo */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
          QUANTUMIX
        </h1>
      </motion.div>

      {/* Progress Bar */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-96">
        <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2s_infinite]" />
        </div>
        <div className="mt-4 text-center">
          <motion.span
            className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
            key={progress}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.1 }}
          >
            {progress}%
          </motion.span>
        </div>
      </div>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: `linear-gradient(${Math.random() * 360}deg, rgb(168, 85, 247), rgb(236, 72, 153), rgb(34, 211, 238))`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </motion.div>
  );
}
