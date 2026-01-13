import { motion } from 'motion/react';
import { MessageSquare, Zap, Globe, Shield, Sparkles, BarChart } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      icon: MessageSquare,
      title: 'Conversational AI',
      description: 'Advanced chatbots that understand context, emotions, and intent to deliver natural, human-like conversations.',
      features: ['Natural Language Processing', 'Multi-language Support', 'Context Awareness', 'Emotion Detection'],
      gradient: 'from-purple-500 via-purple-600 to-purple-700',
      glow: 'rgba(168, 85, 247, 0.5)',
    },
    {
      icon: Zap,
      title: 'Instant Integration',
      description: 'Seamlessly integrate with your existing platforms and tools. Deploy in minutes, not months.',
      features: ['API Integration', 'Widget Embed', 'CRM Sync', 'One-Click Setup'],
      gradient: 'from-pink-500 via-pink-600 to-pink-700',
      glow: 'rgba(236, 72, 153, 0.5)',
    },
    {
      icon: Globe,
      title: 'Omnichannel Support',
      description: 'Reach your customers wherever they are - web, mobile, social media, and messaging apps.',
      features: ['Website Chat', 'WhatsApp', 'Facebook Messenger', 'Slack Integration'],
      gradient: 'from-cyan-500 via-cyan-600 to-cyan-700',
      glow: 'rgba(34, 211, 238, 0.5)',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security with end-to-end encryption and compliance with global data protection standards.',
      features: ['256-bit Encryption', 'GDPR Compliant', 'SOC 2 Certified', 'Data Privacy'],
      gradient: 'from-purple-500 via-pink-500 to-purple-600',
      glow: 'rgba(168, 85, 247, 0.5)',
    },
    {
      icon: Sparkles,
      title: 'AI Training Studio',
      description: 'Train and customize your AI assistant with your own data and brand voice in real-time.',
      features: ['Custom Training', 'Brand Voice', 'Real-time Updates', 'Performance Tuning'],
      gradient: 'from-cyan-500 via-purple-500 to-pink-500',
      glow: 'rgba(34, 211, 238, 0.5)',
    },
    {
      icon: BarChart,
      title: 'Analytics Dashboard',
      description: 'Gain deep insights into customer interactions with comprehensive analytics and reporting.',
      features: ['Real-time Metrics', 'Custom Reports', 'AI Insights', 'Export Data'],
      gradient: 'from-pink-500 via-cyan-500 to-purple-500',
      glow: 'rgba(236, 72, 153, 0.5)',
    },
  ];

  return (
    <section id="services" className="relative min-h-screen py-20 overflow-hidden bg-black">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(168, 85, 247, 0.2) 2px, transparent 2px),
              linear-gradient(90deg, rgba(168, 85, 247, 0.2) 2px, transparent 2px)
            `,
            backgroundSize: '100px 100px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '100px 100px'],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Floating RGB Orbs */}
      <motion.div
        className="absolute top-40 left-10 w-72 h-72 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3), transparent)',
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-40 right-10 w-72 h-72 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3), transparent)',
        }}
        animate={{
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6" style={{ perspective: '800px' }}>
            <motion.div
              className="w-20 h-20 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-2xl flex items-center justify-center border-2 border-purple-400/50"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{
                rotateY: [0, 360],
                rotateX: [0, 15, 0, -15, 0],
              }}
              transition={{
                rotateY: { duration: 8, repeat: Infinity, ease: 'linear' },
                rotateX: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <Sparkles size={40} className="text-white" />
            </motion.div>
          </div>

          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            Our Services
          </motion.h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive AI solutions designed to transform your customer experience and boost engagement.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative group"
              style={{ perspective: '1000px' }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <motion.div
                className="relative h-full p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-black/80 border border-purple-500/30 backdrop-blur-sm overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
                whileHover={{
                  rotateY: 5,
                  rotateX: -5,
                  scale: 1.02,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated Background Gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                {/* Floating Icon */}
                <motion.div
                  className={`w-16 h-16 mb-6 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center border border-white/20 relative`}
                  animate={{
                    y: [0, -10, 0],
                    rotateZ: [0, 5, 0, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.2,
                  }}
                  style={{ transform: 'translateZ(30px)' }}
                >
                  <service.icon size={32} className="text-white" />
                  <motion.div
                    className="absolute inset-0 rounded-xl"
                    animate={{
                      boxShadow: [
                        `0 0 20px ${service.glow}`,
                        `0 0 40px ${service.glow}`,
                        `0 0 20px ${service.glow}`,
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
                <h3 className="text-2xl font-bold text-white mb-4 relative" style={{ transform: 'translateZ(20px)' }}>
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6 relative" style={{ transform: 'translateZ(15px)' }}>
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 relative" style={{ transform: 'translateZ(10px)' }}>
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      className="flex items-center gap-2 text-sm text-gray-500"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 + featureIndex * 0.1 }}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* Hover Border Glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className={`absolute inset-0 rounded-2xl shadow-[0_0_40px_${service.glow}]`} />
                </div>

                {/* Corner Accents */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute top-0 right-0 w-full h-0.5 bg-gradient-to-l ${service.gradient}`} />
                  <div className={`absolute top-0 right-0 w-0.5 h-full bg-gradient-to-b ${service.gradient}`} />
                </div>
                <div className="absolute bottom-0 left-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r ${service.gradient}`} />
                  <div className={`absolute bottom-0 left-0 w-0.5 h-full bg-gradient-to-t ${service.gradient}`} />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative inline-block">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-2xl blur-xl opacity-50"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.button
              className="relative px-10 py-5 rounded-2xl font-bold text-lg text-white bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10">Explore All Services</span>
              <div className="absolute inset-0 opacity-50">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2s_infinite]" />
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
