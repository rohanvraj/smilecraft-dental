import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { doctors, branches } from '../data';
import { MapPin, Star, Award } from 'lucide-react';

const Doctors: React.FC = () => {
  const [selectedBranch, setSelectedBranch] = useState<string>('all');

  const filteredDoctors = selectedBranch === 'all' 
    ? doctors 
    : doctors.filter(doctor => doctor.branch === selectedBranch);

  const uniqueBranches = branches.map(branch => branch.name);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Meet Our Expert{' '}
            <span className="gradient-text">Doctors</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our team of highly qualified dental professionals is committed to providing 
            exceptional care with the latest technology and techniques.
          </p>
        </motion.div>

        {/* Branch Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.button
            onClick={() => setSelectedBranch('all')}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
              selectedBranch === 'all'
                ? 'bg-gradient-to-r from-primary-600 to-dental-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MapPin className="w-4 h-4" />
            All Branches
          </motion.button>
          
          {uniqueBranches.map((branch) => (
            <motion.button
              key={branch}
              onClick={() => setSelectedBranch(branch)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                selectedBranch === branch
                  ? 'bg-gradient-to-r from-primary-600 to-dental-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MapPin className="w-4 h-4" />
              {branch}
            </motion.button>
          ))}
        </motion.div>

        {/* Doctors Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredDoctors.map((doctor) => (
            <motion.div
              key={doctor.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                rotateX: 5,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              {/* Doctor Image */}
              <div className="relative h-64 bg-gradient-to-br from-primary-100 to-dental-100 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-gray-700">
                  {doctor.experience}
                </div>
                <div className="absolute bottom-4 left-4 bg-gradient-to-r from-primary-600 to-dental-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {doctor.branch}
                </div>
              </div>

              {/* Doctor Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                  {doctor.name}
                </h3>
                
                <p className="text-dental-600 font-medium mb-4">
                  {doctor.specialization}
                </p>

                {/* Qualifications */}
                <div className="space-y-2 mb-6">
                  {doctor.qualifications.map((qual, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <Award className="w-4 h-4 text-dental-500" />
                      {qual}
                    </div>
                  ))}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">(4.9/5)</span>
                </div>

                {/* CTA Button */}
                <motion.button
                  className="w-full px-4 py-2 bg-gradient-to-r from-primary-600 to-dental-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Appointment
                </motion.button>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-dental-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="btn-primary text-lg px-8 py-4"
            whileHover={{ 
              scale: 1.05,
              rotateX: 5,
              rotateY: 5
            }}
            whileTap={{ scale: 0.95 }}
          >
            Meet All Our Doctors
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Doctors;
