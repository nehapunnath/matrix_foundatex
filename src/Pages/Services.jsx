import React from "react";
import { motion } from "framer-motion";
import { FaBook, FaUsers, FaGraduationCap, FaLightbulb, FaChartLine, FaQuestionCircle, FaCheckCircle, FaArrowRight, FaStar, FaRocket } from "react-icons/fa";
import { Link } from "react-router-dom";

const Services = () => {
    const benefits = [
        {
            icon: <FaChartLine className="text-4xl" />,
            title: "The Realisation of Goals",
            description: "When you have a big goal in mind, you will focus better. You will start operating your mind in the same way. Entrance tests are necessary for admissions in various courses these days. So, if you do not want to appear in JEE, you can easily utilise your knowledge and prepare yourself for any other entrance exam.",
            gradient: "from-purple-500 to-pink-500",
            bgGradient: "from-purple-50 to-pink-50"
        },
        {
            icon: <FaLightbulb className="text-4xl" />,
            title: "Strengthening Basic Concepts",
            description: "IIT foundation courses teach you the concepts of JEE Main and Advanced from scratch. The foundation courses for IIT JEE will ensure that your concept of energy is clear. We will teach the same concepts that they will study in school and will gradually increase the level.",
            gradient: "from-blue-500 to-cyan-500",
            bgGradient: "from-blue-50 to-cyan-50"
        },
        {
            icon: <FaUsers className="text-4xl" />,
            title: "Expert Guidance from the Beginning",
            description: "From a very early age, your child will be studying from MATRIX FOUNDATEX and subject matter experts who have years of experience in teaching Science and Maths concepts.",
            gradient: "from-green-500 to-emerald-500",
            bgGradient: "from-green-50 to-emerald-50"
        },
        {
            icon: <FaBook className="text-4xl" />,
            title: "High-quality Study Material",
            description: "Whether it be notes, daily practice papers or mock tests, students will receive every study material here at MATRIX FOUNDATEX. We will help them prepare for school examinations with the same enthusiasm and dedication.",
            gradient: "from-orange-500 to-red-500",
            bgGradient: "from-orange-50 to-red-50"
        }
    ];

    const faqs = [
        {
            question: "What is the foundation course for IIT?",
            answer: "The foundation course for IIT JEE Main and Advanced exams is the starting point for JEE aspirants. Students in classes 6-10 can join the foundation course and start preparing for JEE from an early level."
        },
        {
            question: "Is the JEE foundation course tough?",
            answer: "No, JEE Main and Advanced foundation courses by MATRIX FOUNDATEX are not at all stressful/tough for students. They are carefully designed to help students master their school curriculum and enhance their conceptual understanding of JEE."
        },
        {
            question: "When should we start the IIT Foundation Course?",
            answer: "Students from Classes 6-10 can begin with the IIT Foundation Course at any time. It totally depends on the student when he/she wants to start learning. The courses available include an online IIT foundation course for class 9, an IIT foundation course for class 9, an online IIT foundation course for class 8, and an IIT foundation course for class 6."
        },
        {
            question: "How much time is required to prepare for JEE?",
            answer: "It depends on the student, their conceptual understanding and their ability to grasp a topic. Some students start as early as in class 6 while others even begin in Class 12 and still crack JEE. However, we advise students to begin as early as possible to reduce the stress at later stages when they also have to appear in board examinations."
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
                        <motion.div 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="inline-flex items-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full mb-8 shadow-lg"
                        >
                            <FaStar className="mr-2 text-yellow-300" />
                            <span className="font-semibold">Premium Foundation Courses</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                            JEE Main & Advanced
                            <span className="block mt-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                Foundation Courses
                            </span>
                        </h1>
                        
                        <div className="inline-flex items-center bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 shadow-lg border border-gray-200">
                            <span className="text-lg font-semibold text-gray-700">For Classes 6, 7, 8, 9 and 10</span>
                        </div>

                        <div className="max-w-4xl mx-auto">
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-xl text-gray-700 leading-relaxed mb-8 bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-200"
                            >
                                The IIT foundation courses by FOUNDATEX for students of Classes 6-10 are Your small steps towards your bigger goals.
                            </motion.p>
                            
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="text-lg text-gray-600 leading-relaxed bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-200"
                            >
                                This is a JEE foundation course designed to lay the right basis for difficult concepts of Science & Mathematics. Whether it is an IIT foundation course for class 9 or an online IIT foundation course for class 8 or an IIT foundation course for class 6, the foundation course at MATRIX FOUNDATEX prepares the students to attempt a variety of competitive exams and build a strong aptitude from the beginning.
                            </motion.p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="relative py-24 px-6 bg-gradient-to-br from-gray-50 via-white to-purple-50 overflow-hidden">
                {/* <FloatingElements /> */}
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full mb-6 shadow-lg"
                        >
                            <FaLightbulb className="mr-2" />
                            <span className="font-semibold">Why Choose Us?</span>
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            Benefits of Foundation Course
                        </h2>
                        
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-200"
                        >
                            While many parents think that it might be an added burden on their child's shoulders at MATRIX FOUNDATEX we have structured the courses in a way that covers their school syllabus and inculcates advanced knowledge in the students' side by side. 5 benefits of choosing MATRIX FOUNDATEX foundation classes for JEE Main and JEE Advanced.
                        </motion.p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 gap-8"
                    >
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="group relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-50 rounded-3xl shadow-2xl transform group-hover:scale-105 transition-all duration-500"></div>
                                <div className={`relative bg-gradient-to-br ${benefit.bgGradient} rounded-3xl p-8 shadow-2xl border border-gray-200 group-hover:shadow-3xl transition-all duration-500 transform group-hover:-translate-y-2 h-full`}>
                                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${benefit.gradient} text-white shadow-lg mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                                        {benefit.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                                    <p className="text-gray-700 leading-relaxed text-lg">{benefit.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="relative py-24 px-6 bg-gradient-to-br from-white via-blue-50 to-purple-100 overflow-hidden">
                {/* <FloatingElements /> */}
                <div className="max-w-4xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full mb-6 shadow-lg"
                        >
                            <FaQuestionCircle className="mr-2" />
                            <span className="font-semibold">Got Questions?</span>
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                            Frequently Asked Questions
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="group"
                            >
                                <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-2xl border border-gray-200 group-hover:shadow-3xl transition-all duration-500 transform group-hover:-translate-y-1">
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                                                <FaCheckCircle className="text-white text-xl" />
                                            </div>
                                        </div>
                                        <div className="ml-6 flex-1">
                                            <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                                                {faq.question}
                                            </h3>
                                            <p className="text-gray-700 leading-relaxed text-lg bg-white/50 p-4 rounded-xl">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-24 px-6 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center bg-gradient-to-r from-cyan-400 to-blue-400 text-gray-900 px-6 py-3 rounded-full mb-6 shadow-lg font-semibold"
                        >
                            <FaRocket className="mr-2" />
                            Start Your Success Journey
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                            Ready to Build Your
                            <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                IIT Foundation?
                            </span>
                        </h2>
                        
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
                        >
                            Join thousands of successful students who started their IIT-JEE preparation with Matrix Foundatex Foundation Courses
                        </motion.p>
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                        >
                            <Link to={'/contact'}>
                            <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 font-bold px-12 py-5 rounded-2xl hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center gap-4 text-lg mx-auto group">
                                <span className="font-extrabold">Enroll Now</span>
                                <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                            </button>
                            </Link>
                            
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Services;