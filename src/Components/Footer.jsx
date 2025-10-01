import React from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" }
  ];

  const programs = [
    { name: "CA Foundation", href: "/programs" },
    { name: "NEET / IIT-JEE", href: "/programs" },
    { name: "MAT + SAT", href: "/programs" },
    { name: "NDA Coaching", href: "/programs" }
  ];

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="text-lg" />,
      text: "Bengaluru Public School,Doddakammanahalli,Bannerghatta road,Bangalore-560083"
    },
    {
      icon: <FaPhone className="text-lg" />,
      text: "+91 8147500862 | +91 9141924141"
    },
    {
      icon: <FaEnvelope className="text-lg" />,
      text: "rvengasseryrajiv@gmail.com | md@matrixfoundatex.com"
    }
  ];

  // const socialLinks = [
  //   { icon: <FaFacebook />, href: "#", name: "Facebook" },
  //   { icon: <FaTwitter />, href: "#", name: "Twitter" },
  //   { icon: <FaInstagram />, href: "#", name: "Instagram" },
  //   { icon: <FaLinkedin />, href: "#", name: "LinkedIn" }
  // ];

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white">
      {/* Main Footer Content */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        <div className="max-w-7xl mx-auto px-6 py-16 relative">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {/* Company Info */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                
                <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                  Matrix Foundatex
                </h2>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Premier coaching institute shaping futures since 2019. Empowering students to achieve 
                excellence in competitive exams with expert guidance and proven methodologies.
              </p>
              
             
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-bold mb-6 text-cyan-200">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center group"
                      whileHover={{ x: 5 }}
                    >
                      <FaArrowRight className="mr-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Programs */}
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-bold mb-6 text-cyan-200">Our Programs</h3>
              <ul className="space-y-3">
                {programs.map((program) => (
                  <li key={program.name}>
                    <motion.a
                      href={program.href}
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center group"
                      whileHover={{ x: 5 }}
                    >
                      <FaArrowRight className="mr-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {program.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-bold mb-6 text-cyan-200">Contact Us</h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-3 text-gray-300"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-cyan-400 mt-1">{item.icon}</div>
                    <span className="leading-relaxed">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              {/* <div className="mt-8">
                <h4 className="font-semibold mb-4 text-cyan-200">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20 hover:bg-cyan-600 hover:border-cyan-500 transition-all duration-300 group"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <span className="text-lg group-hover:text-white transition-colors duration-300">
                        {social.icon}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div> */}
            </motion.div>
          </motion.div>
        </div>
      </div>

     
             
    </footer>
  );
};

export default Footer;