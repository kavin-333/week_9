import { motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

export function FloatingChatButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full overflow-hidden group"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-cyan-600" />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Pulse Animation */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 via-pink-600 to-cyan-600"
          animate={{
            scale: [1, 1.5, 1.5],
            opacity: [0.5, 0, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />

        {/* Icon */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <motion.div
            initial={false}
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isOpen ? (
              <X size={28} className="text-white" />
            ) : (
              <MessageCircle size={28} className="text-white" />
            )}
          </motion.div>
        </div>

        {/* Shimmer Effect */}
        <div className="absolute inset-0 opacity-50 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_3s_infinite]" />
        </div>

        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: [
              '0 0 20px rgba(168, 85, 247, 0.5)',
              '0 0 40px rgba(236, 72, 153, 0.7)',
              '0 0 20px rgba(168, 85, 247, 0.5)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.button>

      {/* Chat Widget (Mini Preview) */}
      <motion.div
        className="fixed bottom-28 right-8 z-40"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          scale: isOpen ? 1 : 0.8,
          y: isOpen ? 0 : 20,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="w-80 rounded-2xl bg-gradient-to-br from-gray-900/95 to-black/95 border border-purple-500/30 backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="relative p-4 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-cyan-600/20 border-b border-purple-500/30">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(168, 85, 247, 0.5)',
                    '0 0 30px rgba(236, 72, 153, 0.7)',
                    '0 0 20px rgba(168, 85, 247, 0.5)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <MessageCircle size={20} className="text-white" />
              </motion.div>
              <div>
                <h3 className="font-semibold text-white">QUANTUMIX AI</h3>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span>Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Messages Preview */}
          <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
            <motion.div
              className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl p-3 border border-purple-500/20"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <p className="text-sm text-gray-300">
                👋 Hi! I'm QUANTUMIX AI. How can I help you today?
              </p>
            </motion.div>
            <motion.div
              className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-xl p-3 border border-cyan-500/20"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-sm text-gray-300">
                I can help you with:
              </p>
              <ul className="mt-2 space-y-1 text-xs text-gray-400">
                <li>• Product information</li>
                <li>• Pricing & plans</li>
                <li>• Technical support</li>
                <li>• Schedule a demo</li>
              </ul>
            </motion.div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-purple-500/30">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 rounded-lg bg-black/50 border border-purple-500/30 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50"
              />
              <motion.button
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 text-white font-medium text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
