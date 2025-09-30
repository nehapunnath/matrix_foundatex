import React from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaGraduationCap } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-6xl font-extrabold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Contact <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Matrix Foundatex</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Get in touch with us for any queries about our coaching programs
          </motion.p>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Get in Touch</h2>
                <p className="text-xl text-gray-600">
                  Reach out to us for admissions, course details, and any other queries.
                </p>
              </div>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                  <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-4 rounded-xl text-white">
                    <FaMapMarkerAlt className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Our Campus</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Bengaluru Public School<br />
                      Doddakammanahalli, Bannerghatta Road<br />
                      Bangalore - 560083
                    </p>
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-4 rounded-xl text-white">
                    <FaPhone className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Phone Numbers</h3>
                    <p className="text-lg text-gray-800 font-semibold mb-1">+91 8147500862</p>
                    <p className="text-lg text-gray-800 font-semibold">+91 9141924141</p>
                    <p className="text-gray-600 mt-2">Available all days 7:00 AM - 9:00 PM</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-4 rounded-xl text-white">
                    <FaEnvelope className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Email Address</h3>
                    <p className="text-lg text-gray-800 font-semibold mb-2">rvengasseryrajiv@gmail.com</p>
                    <p className="text-gray-600">Quick response within 2 hours</p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                  <div className="bg-gradient-to-r from-orange-500 to-rose-600 p-4 rounded-xl text-white">
                    <FaClock className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Business Hours</h3>
                    <p className="text-gray-600 mb-1">Monday - Sunday: 7:00 AM - 9:00 PM</p>
                    <p className="text-gray-600">Admission enquiries: All days</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Contact & Programs */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {/* Quick Contact */}
              <div className="bg-gradient-to-br from-gray-900 to-purple-900 rounded-3xl p-8 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-6 text-cyan-200">Quick Contact</h3>
                
                <div className="space-y-4 mb-8">
                  <motion.a
                    href="tel:+918147500862"
                    className="flex items-center justify-between p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300 group"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-500 p-2 rounded-lg">
                        <FaPhone className="text-white" />
                      </div>
                      <span className="font-semibold">Call Now</span>
                    </div>
                    <span className="text-cyan-300 font-bold">+91 8147500862</span>
                  </motion.a>

                  <motion.a
                    href="mailto:rvengasseryrajiv@gmail.com"
                    className="flex items-center justify-between p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300 group"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-500 p-2 rounded-lg">
                        <FaEnvelope className="text-white" />
                      </div>
                      <span className="font-semibold">Send Email</span>
                    </div>
                    <span className="text-cyan-300 text-sm">rvengasseryrajiv@gmail.com</span>
                  </motion.a>
                </div>

                <div className="text-center p-4 bg-cyan-500/20 rounded-xl border border-cyan-400/30">
                  <p className="text-cyan-200">
                    🎯 <span className="font-semibold">Admissions Open</span> for all programs
                  </p>
                </div>
              </div>

              {/* Programs Info */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-3 rounded-xl text-white">
                    <FaGraduationCap className="text-2xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Programs</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">CA Foundation</span>
                    <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">Active</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">NEET / IIT-JEE</span>
                    <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-sm font-semibold">Active</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">MAT + SAT</span>
                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold">Active</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">NDA Coaching</span>
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">Active</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Olympiad Prep</span>
                    <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm font-semibold">Active</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-100">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Visit Our Campus</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Located at Bengaluru Public School, easily accessible from all parts of Bangalore
            </p>
          </motion.div>

          <motion.div 
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="h-96 w-full">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.017068223907!2d77.6722773153434!3d12.8446909909004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6c9c9e6c2e9b%3A0x1a7e8d1c4d1c4d1c!2sElectronic%20City%2C%20Bengaluru%2C%20Karnataka%20560100!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="Matrix Foundatex Campus Location"
              ></iframe>
            </div>
            
            <div className="p-6 bg-gradient-to-r from-gray-900 to-purple-900 text-white">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold mb-2">Matrix Foundatex</h3>
                  <p className="text-cyan-200">Bengaluru Public School Campus, Bannerghatta Road</p>
                </div>
                <motion.a
                  href="https://maps.google.com"
                  className="mt-4 md:mt-0 bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 font-bold px-6 py-3 rounded-full hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                >
                  <FaMapMarkerAlt />
                  <span>Get Directions</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;