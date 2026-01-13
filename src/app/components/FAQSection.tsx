import { motion } from 'motion/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/app/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

export function FAQSection() {
  const faqs = [
    {
      question: 'What is QUANTUMIX and how does it work?',
      answer: 'QUANTUMIX is an advanced AI-powered chatbot platform that uses quantum-inspired algorithms to deliver natural, intelligent conversations. Our system learns from every interaction, providing increasingly accurate and personalized responses to your customers.',
    },
    {
      question: 'How long does it take to set up QUANTUMIX?',
      answer: 'Setup is incredibly fast! Most businesses are up and running within 15-30 minutes. Our intuitive onboarding process guides you through connecting your data sources, customizing your bot\'s personality, and deploying it across your preferred channels.',
    },
    {
      question: 'Can QUANTUMIX integrate with my existing tools?',
      answer: 'Absolutely! QUANTUMIX integrates seamlessly with 100+ popular platforms including CRMs (Salesforce, HubSpot), messaging apps (WhatsApp, Slack), helpdesk software (Zendesk, Intercom), and custom APIs. Our developer-friendly documentation makes integration straightforward.',
    },
    {
      question: 'Is my data secure with QUANTUMIX?',
      answer: 'Security is our top priority. We use 256-bit encryption, are SOC 2 certified, and fully GDPR compliant. Your data is stored in secure data centers with regular security audits. We never share your data with third parties and you maintain complete ownership.',
    },
    {
      question: 'What languages does QUANTUMIX support?',
      answer: 'QUANTUMIX supports 95+ languages with native understanding and natural conversation capabilities. Our AI can detect language automatically and switch seamlessly between languages within a single conversation.',
    },
    {
      question: 'How much does QUANTUMIX cost?',
      answer: 'We offer flexible pricing plans starting from $49/month for small businesses up to custom enterprise solutions. All plans include a 14-day free trial with no credit card required. Pricing scales based on conversation volume and features needed.',
    },
    {
      question: 'Can I customize the AI\'s personality and responses?',
      answer: 'Yes! Our AI Training Studio allows you to fully customize your bot\'s personality, tone, and knowledge base. You can upload your own training data, set brand guidelines, and fine-tune responses to perfectly match your brand voice.',
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We provide 24/7 support through multiple channels: live chat, email, and phone for enterprise customers. All plans include access to our comprehensive knowledge base, video tutorials, and community forum. Enterprise plans get a dedicated success manager.',
    },
    {
      question: 'How does billing work?',
      answer: 'Billing is simple and transparent. You\'re charged monthly based on your plan and conversation volume. You can upgrade, downgrade, or cancel anytime. We offer annual plans with a 20% discount. No hidden fees or surprise charges.',
    },
    {
      question: 'What happens if I exceed my plan limits?',
      answer: 'If you approach your plan limits, we\'ll notify you in advance. You can easily upgrade to a higher tier or purchase additional conversation credits. We never cut off your service unexpectedly – your chatbot keeps working to ensure no customer is left hanging.',
    },
  ];

  return (
    <section id="faqs" className="relative min-h-screen py-20 overflow-hidden bg-gradient-to-b from-black via-pink-950/10 to-black">
      {/* Animated Background Circles */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-purple-400"
            style={{
              width: `${100 + i * 50}px`,
              height: `${100 + i * 50}px`,
              left: '50%',
              top: '50%',
              marginLeft: `-${(100 + i * 50) / 2}px`,
              marginTop: `-${(100 + i * 50) / 2}px`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      {/* Floating RGB Orbs */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3), transparent)',
        }}
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* 3D Rotating Icon */}
          <div className="flex justify-center mb-6" style={{ perspective: '800px' }}>
            <motion.div
              className="relative"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.div
                className="w-20 h-20 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-2xl flex items-center justify-center border-2 border-purple-400/50 relative"
                animate={{
                  rotateY: [0, 360],
                  y: [0, -15, 0],
                }}
                transition={{
                  rotateY: { duration: 6, repeat: Infinity, ease: 'linear' },
                  y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                <HelpCircle size={40} className="text-white" />
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  animate={{
                    boxShadow: [
                      '0 0 30px rgba(168, 85, 247, 0.5)',
                      '0 0 50px rgba(236, 72, 153, 0.7)',
                      '0 0 30px rgba(168, 85, 247, 0.5)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </motion.div>
            </motion.div>
          </div>

          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
            style={{ perspective: '500px' }}
            animate={{
              rotateX: [0, 1, 0, -1, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            Frequently Asked Questions
          </motion.h2>
          <p className="text-xl text-gray-400">
            Everything you need to know about QUANTUMIX
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="relative border-none"
                >
                  <motion.div
                    className="relative rounded-xl bg-gradient-to-br from-gray-900/80 to-black/80 border border-purple-500/30 backdrop-blur-sm overflow-hidden group"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Border Glow */}
                    <motion.div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        boxShadow: '0 0 30px rgba(168, 85, 247, 0.3)',
                      }}
                    />

                    <AccordionTrigger className="relative px-6 py-5 text-left hover:no-underline">
                      <div className="flex items-start gap-4 w-full">
                        <motion.div
                          className="flex-shrink-0 w-8 h-8 mt-1 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-lg flex items-center justify-center"
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <span className="text-white font-bold text-sm">
                            {index + 1}
                          </span>
                        </motion.div>
                        <span className="flex-1 text-lg font-semibold text-white pr-4">
                          {faq.question}
                        </span>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="relative px-6 pb-5">
                      <div className="pl-12 text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </AccordionContent>
                  </motion.div>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gray-400 mb-6">
            Still have questions? We're here to help!
          </p>
          <motion.button
            className="relative px-8 py-4 rounded-xl font-semibold text-lg text-white overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600" />
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10">Contact Support</span>
            <div className="absolute inset-0 opacity-50">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
            </div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
