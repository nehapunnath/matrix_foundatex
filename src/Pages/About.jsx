import React from "react";
import { motion } from "framer-motion";
import { FaAward, FaUsers, FaGraduationCap, FaMapMarkerAlt, FaStar, FaQuoteLeft, FaRocket, FaLightbulb, FaChalkboardTeacher } from "react-icons/fa";

const About = () => {
    const stats = [
        { 
            number: "5+", 
            label: "Years Experience", 
            icon: <FaAward className="text-4xl" />, 
            gradient: "from-purple-500 to-pink-500" 
        },
        { 
            number: "952+", 
            label: "Students Trained", 
            icon: <FaUsers className="text-4xl" />, 
            gradient: "from-blue-500 to-cyan-500" 
        },
        { 
            number: "10+", 
            label: "Expert Faculty", 
            icon: <FaChalkboardTeacher className="text-4xl" />, 
            gradient: "from-green-500 to-emerald-500" 
        },
        { 
            number: "100%", 
            label: "Success Rate", 
            icon: <FaGraduationCap className="text-4xl" />, 
            gradient: "from-orange-500 to-red-500" 
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const FloatingElements = () => (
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
                className="absolute top-10 left-5 w-12 h-12 text-purple-300 opacity-40"
            >
                <FaStar className="w-full h-full" />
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
                className="absolute top-20 right-8 w-8 h-8 text-cyan-300 opacity-40"
            >
                <FaRocket className="w-full h-full" />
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
                className="absolute bottom-10 left-8 w-10 h-10 text-yellow-300 opacity-40"
            >
                <FaGraduationCap className="w-full h-full" />
            </motion.div>
        </>
    );

    return (
        <div className="font-sans text-gray-800 bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen">

            {/* Introduction Section */}
            <section className="relative py-24 px-6 bg-gradient-to-br from-white via-purple-50 to-blue-100 overflow-hidden">
                {/* <FloatingElements /> */}
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        {/* <motion.div 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="inline-flex items-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full mb-8 shadow-lg"
                        >
                            <FaStar className="mr-2 text-yellow-300" />
                            <span className="font-semibold">Established 2019</span>
                        </motion.div> */}

                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                            About 
                            <span className="block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                Matrix Foundatex
                            </span>
                        </h1>
                        
                        <div className="inline-flex items-center bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 shadow-lg border border-gray-200">
                            <span className="text-lg font-semibold text-gray-700">Gateway to School Foundations</span>
                        </div>

                        <div className="max-w-4xl mx-auto">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-200"
                            >
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    <strong>MATRIX FOUNDATEX - Gateway to school foundations</strong>
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    The Indian Institutes of Technology (IITs) are prestigious central government owned public technical institutes located across India. Known for their excellence in education, they are under the ownership of the Ministry of Education of the Government of India. They are governed by the Institutes of Technology Act, 1961, declaring them as Institutes of National Importance and laying down their powers, duties, and framework for governance as the country's premier institutions in the field of technology.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    The act currently lists twenty-three IITs. Each IIT has autonomy and is linked to others through a common council called the IIT Council, which oversees their administration. The Minister of Education of India is the ex officio Chairperson of the IIT Council.
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Founder Section */}
            <section className="relative py-24 px-6 bg-gradient-to-br from-gray-50 via-white to-purple-50 overflow-hidden">
                {/* <FloatingElements /> */}
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200"
                    >
                        <div className="grid md:grid-cols-2 gap-12">
                            {/* Founder Image */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="h-full min-h-96 flex items-center justify-center p-8 bg-gradient-to-br from-purple-50 to-blue-50">
                                    <div className="text-center w-full">
                                        {/* Founder Image - Full Display */}
                                        <motion.div
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            transition={{ duration: 0.6 }}
                                            className="w-full max-w-md mx-auto mb-6 overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                                        >
                                            <img
                                                src="https://www.matrixfoundatex.com/images/rajiv-vr.jpg"
                                                alt="Mr. Rajiv V.R - Founder and CEO of Matrix Foundatex"
                                                className="w-full h-auto object-cover"
                                            />
                                        </motion.div>

                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.6, delay: 0.3 }}
                                        >
                                            <h3 className="text-2xl font-bold text-gray-900">Mr. Rajiv V.R</h3>
                                            <p className="text-purple-600 font-semibold">Founder and CEO</p>
                                            <p className="text-gray-600 mt-2">MATRIX FOUNDATEX</p>
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Founder Details */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="p-12 flex flex-col justify-center"
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className="flex items-center mb-6"
                                >
                                    <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-4"></div>
                                    <h2 className="text-3xl font-extrabold text-gray-900">Meet Our Founder</h2>
                                </motion.div>

                                <div className="space-y-6">
                                    <motion.p
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.1 }}
                                        className="text-lg text-gray-600 leading-relaxed"
                                    >
                                        Mr. Rajiv is a highly experienced professional with a diverse background in administration and teaching. With a total of 20 years of industry experience, he has made significant contributions in the field of education and leadership.
                                    </motion.p>

                                    <motion.p
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.2 }}
                                        className="text-lg text-gray-600 leading-relaxed"
                                    >
                                        For 8 years, he served as the CEO of OSMK Educational Trust, where he successfully led the organization in achieving its mission of providing quality education to students. During his tenure, he implemented strategic initiatives that resulted in the growth and development of the trust.
                                    </motion.p>

                                    <motion.p
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.3 }}
                                        className="text-lg text-gray-600 leading-relaxed"
                                    >
                                        Mr. Rajiv holds an MBA in HR and Finance Management, equipping him with a strong foundation in business administration and financial acumen. Additionally, he pursued a degree in Electronics and Communication Engineering, enhancing his technical skills and understanding of the field.
                                    </motion.p>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.4 }}
                                        className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border-l-4 border-purple-500 shadow-lg"
                                    >
                                        <p className="text-gray-700 leading-relaxed font-medium">
                                            Throughout his career, Mr. Rajiv has showcased exceptional leadership abilities. He has successfully managed and supervised 18 academic coaching and educational centers across India, overseeing their operations and ensuring the delivery of high-quality educational services.
                                        </p>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.5 }}
                                        className="space-y-4"
                                    >
                                        <h4 className="text-xl font-bold text-gray-900">Educational Qualifications</h4>
                                        <ul className="space-y-3">
                                            <li className="flex items-center bg-white/50 p-3 rounded-lg shadow-sm">
                                                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                                                <span className="text-gray-700 font-medium">MBA in HR and Finance Management</span>
                                            </li>
                                            <li className="flex items-center bg-white/50 p-3 rounded-lg shadow-sm">
                                                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                                                <span className="text-gray-700 font-medium">Degree in Electronics and Communication Engineering</span>
                                            </li>
                                        </ul>
                                    </motion.div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.6 }}
                                        className="bg-gradient-to-r from-gray-900 to-purple-900 rounded-xl p-8 text-white shadow-2xl"
                                    >
                                        <FaQuoteLeft className="text-3xl text-cyan-400 mb-4" />
                                        <p className="text-lg italic leading-relaxed">
                                            "Our mission is to provide exceptional educational coaching that empowers students to achieve their academic dreams through personalized guidance and innovative teaching methodologies."
                                        </p>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative py-24 px-6 bg-gradient-to-br from-white via-blue-50 to-purple-100 overflow-hidden">
                {/* <FloatingElements /> */}
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Our Achievements</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Years of excellence in shaping successful academic careers and building future leaders
                        </p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="group relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-50 rounded-3xl shadow-2xl transform group-hover:scale-105 transition-all duration-500"></div>
                                <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-200 group-hover:shadow-3xl transition-all duration-500 transform group-hover:-translate-y-2 text-center">
                                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${stat.gradient} text-white shadow-lg mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                                        {stat.icon}
                                    </div>
                                    <div className="text-4xl font-extrabold text-gray-900 mb-2">{stat.number}</div>
                                    <div className="text-gray-600 font-medium text-lg">{stat.label}</div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="relative py-24 px-6 bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden">
                {/* <FloatingElements /> */}
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full mb-6 shadow-lg"
                        >
                            <FaLightbulb className="mr-2" />
                            <span className="font-semibold">Our Philosophy</span>
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            Our Mission & Vision
                        </h2>
                        
                        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 shadow-2xl border border-gray-200 group-hover:shadow-3xl transition-all duration-500 transform group-hover:-translate-y-2 h-full">
                                    <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto shadow-lg transform group-hover:scale-110 transition-transform duration-300">M</div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                                    <p className="text-gray-700 leading-relaxed text-lg">
                                        To provide exceptional educational coaching that empowers students to achieve their academic dreams through personalized guidance, expert faculty, and innovative teaching methodologies.
                                    </p>
                                </div>
                            </motion.div>
                            
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-2xl border border-gray-200 group-hover:shadow-3xl transition-all duration-500 transform group-hover:-translate-y-2 h-full">
                                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto shadow-lg transform group-hover:scale-110 transition-transform duration-300">V</div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                                    <p className="text-gray-700 leading-relaxed text-lg">
                                        To be the premier coaching institute that transforms aspiring students into successful professionals, creating leaders who will shape the future of our nation.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;