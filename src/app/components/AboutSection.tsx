import { motion } from 'motion/react';
import { Brain, Target, Users, Rocket } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex items-center py-20 overflow-hidden bg-gradient-to-b from-black via-purple-950/20 to-black">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
            style={{ perspective: '500px', transformStyle: 'preserve-3d' }}
            animate={{
              rotateX: [0, 2, 0, -2, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            About QUANTUMIX
          </motion.h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We're pioneering the future of conversational AI with quantum-inspired technology that adapts and learns from every interaction.
          </p>
        </motion.div>

        {/* 3D Rotating Center Piece */}
        <div className="flex justify-center mb-20" style={{ perspective: '1200px' }}>
          <motion.div
            className="relative w-64 h-64"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{
              rotateY: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {/* Outer Ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-purple-500/30"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            {/* Middle Ring */}
            <motion.div
              className="absolute inset-8 rounded-full border-4 border-pink-500/40"
              style={{ transform: 'rotateX(60deg)' }}
              animate={{
                rotateZ: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            {/* Inner Ring */}
            <motion.div
              className="absolute inset-16 rounded-full border-4 border-cyan-500/50"
              style={{ transform: 'rotateY(60deg)' }}
              animate={{
                rotateZ: [360, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            {/* Core */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-24 h-24 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(168,85,247,0.6)]"
                animate={{
                  scale: [1, 1.1, 1],
                  boxShadow: [
                    '0 0 60px rgba(168,85,247,0.6)',
                    '0 0 80px rgba(236,72,153,0.8)',
                    '0 0 60px rgba(168,85,247,0.6)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Brain size={40} className="text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Brain,
              title: 'Quantum Intelligence',
              desc: 'Advanced AI algorithms that process information at unprecedented speeds',
              color: 'from-purple-500 to-purple-700',
            },
            {
              icon: Target,
              title: 'Precision Targeting',
              desc: 'Understand customer intent with 99.9% accuracy in real-time',
              color: 'from-pink-500 to-pink-700',
            },
            {
              icon: Users,
              title: 'Human-Like Interaction',
              desc: 'Natural conversations that feel genuinely personal and engaging',
              color: 'from-cyan-500 to-cyan-700',
            },
            {
              icon: Rocket,
              title: 'Rapid Deployment',
              desc: 'Get up and running in minutes with our intuitive setup process',
              color: 'from-purple-500 to-cyan-500',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="relative group"
              style={{ perspective: '1000px' }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <motion.div
                className="relative p-6 h-full rounded-2xl bg-gradient-to-br from-gray-900/50 to-black/50 border border-purple-500/30 backdrop-blur-sm overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
                whileHover={{
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.05,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* RGB Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-20 blur-xl`} />
                </div>

                {/* Icon */}
                <motion.div
                  className={`w-14 h-14 mb-4 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center border border-white/20 relative`}
                  animate={{
                    rotateZ: [0, 5, 0, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.3,
                  }}
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <feature.icon size={28} className="text-white" />
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(168,85,247,0.3)',
                        '0 0 40px rgba(236,72,153,0.5)',
                        '0 0 20px rgba(168,85,247,0.3)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 relative" style={{ transform: 'translateZ(10px)' }}>
                  {feature.title}
                </h3>
                <p className="text-gray-400 relative" style={{ transform: 'translateZ(5px)' }}>
                  {feature.desc}
                </p>

                {/* Border Glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className={`absolute inset-0 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.3)]`} />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { value: '10M+', label: 'Conversations' },
            { value: '99.9%', label: 'Uptime' },
            { value: '150+', label: 'Countries' },
            { value: '<100ms', label: 'Response Time' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-cyan-900/20 border border-purple-500/20 backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
