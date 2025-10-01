import React from "react";
import { FaStar, FaChalkboardTeacher, FaUsers, FaAward, FaClock, FaRocket, FaChartLine, FaGraduationCap, FaBook, FaLaptop, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Home = () => {
  const programs = [
    {
      title: "CA Foundation",
      desc: "Build a strong foundation for your Chartered Accountancy career with expert guidance and comprehensive preparation.",
      color: "from-purple-600 to-indigo-700",
      btnColor: "bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800",
      icon: <FaGraduationCap className="text-3xl" />,
     
       img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "NEET / IIT-JEE",
      desc: "Ace your medical and engineering entrance exams with our specialized coaching and proven strategies.",
      color: "from-emerald-600 to-teal-700",
      btnColor: "bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800",
      icon: <FaBook className="text-3xl" />,
      img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      
    },
    {
      title: "MAT + SAT",
      desc: "Master management and scholastic aptitude tests with comprehensive preparation and expert guidance.",
      color: "from-orange-500 to-rose-600",
      btnColor: "bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700",
      icon: <FaLaptop className="text-3xl" />,
      img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "NDA Coaching",
      desc: "Prepare for National Defence Academy with complete training covering written exams and personality development.",
      color: "from-blue-600 to-cyan-600",
      btnColor: "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700",
      icon: <FaRocket className="text-3xl" />,
      img: "https://image-tc.galaxy.tf/wijpeg-7eacs92jhacpkfm7jg7qu74uj/diary-planning.jpg",
    },
    {
      title: "Olympiad Preparation",
      desc: "Excel in National and International Olympiads with specialized training and expert mentorship.",
      color: "from-yellow-500 to-amber-600",
      btnColor: "bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700",
      icon: <FaAward className="text-3xl" />,
       img: "https://byu-pathway.brightspotcdn.com/dims4/default/1a670e9/2147483647/strip/true/crop/1266x662+0+0/resize/600x314!/quality/90/?url=http%3A%2F%2Fbyu-pathway-brightspot.s3.amazonaws.com%2Fba%2F31%2F008d47e240489ef92100d2f52503%2Fdiseno-sin-titulo-14.png",
    },
  ];

  const stats = [
    { number: "952+", label: "Students Trained", icon: <FaUsers className="text-4xl" />, color: "text-blue-500" },
    { number: "100%", label: "Success Rate", icon: <FaAward className="text-4xl" />, color: "text-green-500" },
    { number: "10+", label: "Expert Faculty", icon: <FaChalkboardTeacher className="text-4xl" />, color: "text-purple-500" },
    { number: "5+", label: "Years Experience", icon: <FaClock className="text-4xl" />, color: "text-orange-500" },
  ];

  const features = [
    {
      icon: <FaChalkboardTeacher className="text-5xl" />,
      title: "Expert Faculty",
      description: "Learn from industry professionals with proven track records",
      color: "bg-blue-50 text-blue-600",
      svg: (
        <svg viewBox="0 0 200 200" className="w-24 h-24">
          <path fill="currentColor" d="M100,30A70,70,0,1,0,170,100,70,70,0,0,0,100,30Zm0,130A60,60,0,1,1,160,100,60,60,0,0,1,100,160Z"/>
          <circle fill="currentColor" cx="100" cy="80" r="20"/>
          <path fill="currentColor" d="M140,140a60,60,0,0,0-80,0,5,5,0,0,0,7,7,50,50,0,0,1,66,0,5,5,0,0,0,7-7Z"/>
        </svg>
      )
    },
    {
      icon: <FaRocket className="text-5xl" />,
      title: "Proven Results",
      description: "Structured curriculum for maximum concept retention",
      color: "bg-green-50 text-green-600",
      svg: (
        <svg viewBox="0 0 200 200" className="w-24 h-24">
          <path fill="currentColor" d="M180,100a80,80,0,1,1-80-80A80,80,0,0,1,180,100Z" opacity="0.1"/>
          <path fill="currentColor" d="M140,60,100,100,80,80,60,100l20,20,40-40,20-20Z"/>
          <path fill="currentColor" d="M120,120l20,20-40,40-20-20Z"/>
        </svg>
      )
    },
    {
      icon: <FaUsers className="text-5xl" />,
      title: "Personalized Approach",
      description: "Individual attention and customized learning paths",
      color: "bg-purple-50 text-purple-600",
      svg: (
        <svg viewBox="0 0 200 200" className="w-24 h-24">
          <path fill="currentColor" d="M150,120a50,50,0,0,0-100,0,5,5,0,0,0,10,0,40,40,0,0,1,80,0,5,5,0,0,0,10,0Z"/>
          <circle fill="currentColor" cx="100" cy="70" r="25"/>
          <path fill="currentColor" d="M130,150H70a5,5,0,0,0,0,10h60a5,5,0,0,0,0-10Z"/>
          <path fill="currentColor" d="M120,170H80a5,5,0,0,0,0,10h40a5,5,0,0,0,0-10Z"/>
        </svg>
      )
    },
    {
      icon: <FaChartLine className="text-5xl" />,
      title: "Progress Tracking",
      description: "Regular assessments and performance analysis",
      color: "bg-orange-50 text-orange-600",
      svg: (
        <svg viewBox="0 0 200 200" className="w-24 h-24">
          <polyline fill="none" stroke="currentColor" strokeWidth="10" points="40,140 80,100 120,120 160,80"/>
          <line x1="40" y1="40" x2="40" y2="160" stroke="currentColor" strokeWidth="8"/>
          <line x1="40" y1="160" x2="160" y2="160" stroke="currentColor" strokeWidth="8"/>
        </svg>
      )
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

  // Background SVG Patterns
  const BackgroundPattern = () => (
    <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 100 100">
      <defs>
        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="100" height="100" fill="url(#grid)"/>
    </svg>
  );

  const FloatingShapes = () => (
    <>
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-10 w-20 h-20 text-purple-300 opacity-40"
      >
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="currentColor"/>
        </svg>
      </motion.div>
      
      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
        className="absolute top-1/3 right-20 w-16 h-16 text-cyan-300 opacity-40"
      >
        <svg viewBox="0 0 100 100">
          <polygon points="50,10 90,90 10,90" fill="currentColor"/>
        </svg>
      </motion.div>

      <motion.div
        animate={{
          y: [0, -10, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-1/4 left-20 w-12 h-12 text-yellow-300 opacity-40"
      >
        <svg viewBox="0 0 100 100">
          <rect x="20" y="20" width="60" height="60" fill="currentColor"/>
        </svg>
      </motion.div>
    </>
  );

  return (
    <div className="font-sans text-gray-800 bg-gray-50 overflow-hidden">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white py-28 px-6 overflow-hidden"
      >
        <BackgroundPattern />
        <FloatingShapes />
        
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
            <Link to={'/programs'}>
            <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 font-bold px-10 py-4 rounded-full hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-3 text-lg">
              Explore Programs <FaArrowRight />
            </button>
            </Link>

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
     {/* Programs Section */}
{/* Programs Section */}
<motion.section 
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="py-24 px-6 bg-gradient-to-b from-white to-gray-100 relative"
>
  <BackgroundPattern />
  <div className="max-w-7xl mx-auto relative z-10">
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Our Programs</h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        Comprehensive coaching programs designed to build strong foundations and achieve academic excellence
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
          className="bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden group border border-gray-100 hover:transform hover:-translate-y-4 flex flex-col h-full"
        >
          {/* Image Container */}
          <div className="relative overflow-hidden h-48">
            <img 
              src={prog.img} 
              alt={prog.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            
            {/* Icon and Title Overlay */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-4 mb-3">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${prog.color} text-white shadow-lg`}>
                  {prog.icon}
                </div>
                <h3 className="text-2xl font-bold text-white drop-shadow-lg">{prog.title}</h3>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-8 flex flex-col flex-grow">
            <p className="text-gray-600 mb-6 leading-relaxed text-lg flex-grow">{prog.desc}</p>
            
            {/* Additional Info Based on Program Type */}
            {prog.title === "CA Foundation" && (
              <div className="mt-2">
                <span className="inline-block bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                  Admission Started
                </span>
              </div>
            )}
            
            {prog.title === "NEET / IIT-JEE" && (
              <div className="mt-2">
                <span className="inline-block bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-sm font-semibold">
                  Grades 11 & 12
                </span>
              </div>
            )}
            
            {prog.title === "MAT + SAT" && (
              <div className="mt-2">
                <span className="inline-block bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                  For Class X
                </span>
                <p className="text-sm text-gray-500">NTSE Preparation with Mental Ability & Scholastic Aptitude Tests</p>
              </div>
            )}
            
            {prog.title === "NDA Coaching" && (
              <div className="mt-2">
                <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                  Open for 2025-26
                </span>
                <p className="text-sm text-gray-500">Maths, English & General Ability Test</p>
              </div>
            )}
            
            {prog.title === "Olympiad Preparation" && (
              <div className="mt-2">
                <span className="inline-block bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                  Grades 1 to 5
                </span>
                <p className="text-sm text-gray-500">Science, Maths, English & Mental Ability</p>
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </motion.div>

    {/* View All Programs CTA */}
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      viewport={{ once: true }}
      className="text-center mt-16"
    >
      <Link to={'/programs'}>
       <button className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-10 py-4 rounded-full font-bold hover:from-gray-900 hover:to-black transition-all duration-300 transform hover:scale-105 shadow-xl border border-gray-700 text-lg flex items-center gap-3 mx-auto">
        View All Programs
        <FaArrowRight className="text-sm" />
      </button>
      </Link>
     
    </motion.div>
  </div>
</motion.section>

      {/* Features Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-24 px-6 bg-white relative"
      >
        <BackgroundPattern />
        <div className="max-w-7xl mx-auto relative z-10">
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
                <div className={`${feature.color} w-24 h-24 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  {feature.svg}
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
        className="py-24 px-6 bg-gradient-to-br from-gray-50 to-blue-100 relative"
      >
        <BackgroundPattern />
        <div className="max-w-7xl mx-auto relative z-10">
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
                <Link to={'/contact'}>
                <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 font-bold px-12 py-4 rounded-full hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg">
                  Start Your Journey
                </button>
                </Link>
                
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;