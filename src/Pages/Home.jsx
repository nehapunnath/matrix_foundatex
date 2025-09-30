import React from "react";
import { FaStar, FaChalkboardTeacher, FaUsers, FaAward, FaClock, FaRocket, FaChartLine, FaGraduationCap, FaBook, FaLaptop, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Home = () => {
  const programs = [
    {
      title: "CA Foundation",
      desc: "Build a strong foundation for your Chartered Accountancy career with expert guidance and comprehensive preparation.",
      img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      color: "from-purple-600 to-indigo-700",
      btnColor: "bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800",
      icon: <FaGraduationCap className="text-3xl" />
    },
    {
      title: "NEET / IIT-JEE",
      desc: "Ace your medical and engineering entrance exams with our specialized coaching and proven strategies.",
      img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      color: "from-emerald-600 to-teal-700",
      btnColor: "bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800",
      icon: <FaBook className="text-3xl" />
    },
    {
      title: "MAT + SAT",
      desc: "Master management and scholastic aptitude tests with comprehensive preparation and expert guidance.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4khpAXNBbhwkq2YrZaJ8sJaFMx_nIs57orA&s",
      color: "from-orange-500 to-rose-600",
      btnColor: "bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700",
      icon: <FaLaptop className="text-3xl" />
    },
    {
      title: "NDA Coaching",
      desc: "Prepare for National Defence Academy with complete training covering written exams and personality development.",
      img: "https://image-tc.galaxy.tf/wijpeg-7eacs92jhacpkfm7jg7qu74uj/diary-planning.jpg",
      color: "from-blue-600 to-cyan-600",
      btnColor: "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700",
      icon: <FaRocket className="text-3xl" />
    },
    {
      title: "Olympiad Preparation",
      desc: "Excel in National and International Olympiads with specialized training and expert mentorship.",
      img: "https://byu-pathway.brightspotcdn.com/dims4/default/1a670e9/2147483647/strip/true/crop/1266x662+0+0/resize/600x314!/quality/90/?url=http%3A%2F%2Fbyu-pathway-brightspot.s3.amazonaws.com%2Fba%2F31%2F008d47e240489ef92100d2f52503%2Fdiseno-sin-titulo-14.png",
      color: "from-yellow-500 to-amber-600",
      btnColor: "bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700",
      icon: <FaAward className="text-3xl" />
    },
  ];

  const stats = [
    { number: "952+", label: "Students Trained", icon: <FaUsers className="text-4xl" />, color: "text-blue-500" },
    { number: "95%", label: "Success Rate", icon: <FaAward className="text-4xl" />, color: "text-green-500" },
    { number: "10+", label: "Expert Faculty", icon: <FaChalkboardTeacher className="text-4xl" />, color: "text-purple-500" },
    { number: "5+", label: "Years Experience", icon: <FaClock className="text-4xl" />, color: "text-orange-500" },
  ];

  const features = [
    {
      icon: <FaChalkboardTeacher className="text-5xl" />,
      title: "Expert Faculty",
      description: "Learn from industry professionals with proven track records",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: <FaRocket className="text-5xl" />,
      title: "Proven Results",
      description: "Structured curriculum for maximum concept retention",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: <FaUsers className="text-5xl" />,
      title: "Personalized Approach",
      description: "Individual attention and customized learning paths",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: <FaChartLine className="text-5xl" />,
      title: "Progress Tracking",
      description: "Regular assessments and performance analysis",
      color: "bg-orange-50 text-orange-600"
    }
  ];

  const successStories = [
    {
      name: "Aarav Sharma",
      course: "CA Foundation",
      achievement: "AIR 24",
      story: "The systematic approach and expert guidance helped me secure All India Rank 24.",
      rating: 5
    },
    {
      name: "Priya Patel",
      course: "NEET",
      achievement: "MBBS AIIMS",
      story: "Personalized mentoring was instrumental in my AIIMS admission.",
      rating: 5
    },
    {
      name: "Rohan Mehta",
      course: "JEE Advanced",
      achievement: "IIT Bombay CSE",
      story: "The focused approach helped me crack JEE Advanced and secure CSE at IIT Bombay.",
      rating: 5
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="font-sans text-gray-800 bg-gray-50">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white py-28 px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <motion.div 
          className="absolute top-20 left-20 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-8 border border-white/20 shadow-lg"
          >
            <span className="text-yellow-300 mr-3 text-2xl">★</span>
            <span className="text-lg font-semibold">Premier Coaching Since 2019</span>
          </motion.div>

          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold leading-tight mb-8"
          >
            Shape Your
            <span className="block mt-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Future Success
            </span>
          </motion.h1>

          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed font-light"
          >
            Master <span className="font-semibold text-cyan-300">CA Foundation, NEET, IIT-JEE, MAT+SAT, NDA & Olympiads</span> with world-class coaching
          </motion.p>

          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 font-bold px-10 py-4 rounded-full hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-3 text-lg">
              Explore Programs <FaArrowRight />
            </button>
            
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="bg-white/10 backdrop-blur-md rounded-3xl p-10 max-w-5xl mx-auto border border-white/20 shadow-2xl"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants}
                  className="text-center"
                >
                  <div className={`${stat.color} flex justify-center mb-4`}>{stat.icon}</div>
                  <div className="text-4xl font-extrabold text-white mb-2">{stat.number}</div>
                  <div className="text-cyan-200 text-sm font-medium uppercase tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Programs Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-24 px-6 bg-gradient-to-b from-white to-gray-100"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Tailored coaching programs designed to unlock your potential
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {programs.map((prog, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden group border border-gray-100 hover:transform hover:-translate-y-4"
              >
                <div className="relative overflow-hidden h-56">
                  <img 
                    src={prog.img} 
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <div className={`p-4 rounded-full bg-gradient-to-r ${prog.color} text-white inline-flex mb-4 shadow-lg`}>
                      {prog.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white">{prog.title}</h3>
                  </div>
                </div>
                
                <div className="p-8">
                  <p className="text-gray-600 mb-6 leading-relaxed text-lg">{prog.desc}</p>
                  <button className={`${prog.btnColor} text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 w-full text-center shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-lg`}>
                    Learn More <FaArrowRight className="text-sm" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-24 px-6 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Why Matrix Foundatex?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover our unique approach to transformative education
            </p>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 group hover:transform hover:-translate-y-4 text-center"
              >
                <div className={`${feature.color} w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Success Stories Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-24 px-6 bg-gradient-to-br from-gray-50 to-blue-100"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Inspiring journeys of students who achieved greatness</p>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {successStories.map((student, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 group hover:transform hover:-translate-y-4"
              >
                <div className="flex items-center mb-6">
                  
                  <div>
                    <h4 className="font-bold text-gray-900 text-xl">{student.name}</h4>
                  </div>
                </div>
                <div className="flex items-center mb-4">
                  {[...Array(student.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 fill-current text-xl" />
                  ))}
                </div>
                <p className="text-gray-600 italic leading-relaxed text-lg border-l-4 border-purple-500 pl-4">
                  "{student.story}"
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Final CTA */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <div className="bg-gradient-to-r from-gray-900 to-purple-900 rounded-3xl p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500"></div>
              <motion.h3 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-extrabold mb-6"
              >
                Start Your Journey to Excellence
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
              >
                Join thousands of successful students with our expert-led coaching
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 font-bold px-12 py-4 rounded-full hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg">
                  Start Your Journey
                </button>
                
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};


export default Home;