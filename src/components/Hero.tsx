import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, MessageCircle, Sparkles, Heart, Shield } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const backgroundY = useTransform(scrollY, [0, 500], [0, -200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  // Scroll-based text color shift
  const textColor = useTransform(
    scrollY,
    [0, 300],
    ['rgb(255, 255, 255)', 'rgb(34, 197, 94)']
  );

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'd like to book an appointment at SmileCraft Dental. Can you help me?");
    window.open(`https://wa.me/15551234567?text=${message}`, '_blank');
  };

  const handleBookAppointment = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-dental-800">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-primary-800/50 to-dental-800/50"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </motion.div>

      {/* Animated Background Circles */}
      <motion.div
        className="absolute top-20 left-20 w-32 h-32 bg-primary-400/20 rounded-full blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-40 right-32 w-24 h-24 bg-dental-400/20 rounded-full blur-xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      <motion.div
        className="absolute bottom-32 left-1/3 w-20 h-20 bg-accent-400/20 rounded-full blur-xl"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headline */}
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ color: textColor }}
          >
            Transform Your{' '}
            <span className="gradient-text animate-gradient bg-gradient-to-r from-primary-400 via-dental-400 to-accent-400 bg-clip-text text-transparent">
              Smile
            </span>{' '}
            with Expert{' '}
            <span className="gradient-text animate-gradient bg-gradient-to-r from-dental-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
              Care
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Experience world-class dental care in a comfortable, modern environment. 
            Our team of experts is dedicated to creating beautiful, healthy smiles.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              className="btn-primary flex items-center gap-2 group"
              onClick={handleBookAppointment}
              whileHover={{ 
                scale: 1.05,
                rotateX: 5,
                rotateY: 5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-5 h-5 group-hover:animate-pulse" />
              Book Appointment
            </motion.button>
            
            <motion.button
              className="btn-secondary flex items-center gap-2 group"
              onClick={handleWhatsApp}
              whileHover={{ 
                scale: 1.05,
                rotateX: 5,
                rotateY: 5,
                backgroundColor: "rgba(255,255,255,0.2)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle className="w-5 h-5 group-hover:animate-pulse" />
              WhatsApp Us
            </motion.button>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {[
              { icon: Sparkles, text: "Modern Technology" },
              { icon: Heart, text: "Patient Care" },
              { icon: Shield, text: "Safe & Clean" },
              { icon: Phone, text: "24/7 Support" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="glass-effect rounded-xl p-4 text-center"
                whileHover={{ 
                  scale: 1.05,
                  rotateX: 5,
                  rotateY: 5,
                  backgroundColor: "rgba(255,255,255,0.15)"
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              >
                <feature.icon className="w-8 h-8 mx-auto mb-2 text-dental-400" />
                <p className="text-sm text-white/90 font-medium">{feature.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ opacity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
