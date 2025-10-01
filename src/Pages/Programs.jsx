import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaFlask, FaCalculator, FaRocket, FaStar, FaBook, FaUsers, FaAward, FaChartLine, FaPhone, FaEnvelope } from "react-icons/fa";

const Programs = () => {
    const programs = [
        {
            id: 1,
            title: "CA Foundation",
            subtitle: "CHARTERED ACCOUNTANCY PREPARATION",
            tagline: "Secure your future with expert guided CA Foundation preparation",
            status: "ADMISSION STARTED",
            description: "Begin your journey to become a Chartered Accountant with our comprehensive CA Foundation program. Our course is designed to build strong fundamentals in accounting principles, business laws, and quantitative techniques.",
            features: [
                "Comprehensive coverage of all four papers: Principles and Practice of Accounting, Business Laws, Business Correspondence and Reporting, and Business Mathematics",
                "Expert faculty with decades of CA coaching experience",
                "Regular mock tests and performance analysis",
                "Dedicated doubt-solving sessions",
                "Study material aligned with ICAI syllabus",
                "Personalized mentorship and guidance"
            ],
            benefits: [
                "Strong foundation for CA Intermediate and Final",
                "Understanding of business and accounting concepts",
                "Development of analytical and logical thinking",
                "Preparation for real-world business scenarios"
            ],
            duration: "6-8 months comprehensive program",
            // image: "/images/ca-foundation.jpg",
            gradient: "from-purple-500 to-indigo-600",
            icon: <FaGraduationCap className="text-4xl" />,
            bgColor: "bg-purple-50"
        },
        {
            id: 2,
            title: "NEET/IIT-JEE",
            subtitle: "MEDICAL & ENGINEERING ENTRANCE COACHING",
            tagline: "Move to Higher Levels of Success with specialized coaching",
            grades: "GRADE 11 & 12",
            description: "Comprehensive coaching program for India's most prestigious medical and engineering entrance exams. Our program is designed to help students crack NEET and JEE with confidence and excellence.",
            features: [
                "Dual preparation strategy for NEET and JEE aspirants",
                "Expert faculty from IITs and medical colleges",
                "Advanced problem-solving techniques",
                "Regular practice sessions and mock tests",
                "Comprehensive study material and question banks",
                "Doubt clearing sessions and personalized attention"
            ],
            subjects: {
                "Physics": "Mechanics, Electrodynamics, Modern Physics, Thermodynamics",
                "Chemistry": "Physical, Organic, Inorganic Chemistry with focus on NCERT",
                "Biology": "Botany and Zoology with diagram-based learning",
                "Mathematics": "Calculus, Algebra, Coordinate Geometry, Probability"
            },
            success: "95%+ selection rate in previous batches",
            // image: "/images/neet-jee.jpg",
            gradient: "from-blue-500 to-cyan-600",
            icon: <FaFlask className="text-4xl" />,
            bgColor: "bg-blue-50"
        },
        {
            id: 3,
            title: "MAT + SAT",
            subtitle: "NTSE PREPARATION FOR CLASS X",
            tagline: "Begin NTSE Preparation Early with Matrix Excellence",
            description: "Comprehensive preparation program for National Talent Search Examination (NTSE) focusing on Mental Ability Test (MAT) and Scholastic Aptitude Test (SAT).",
            tests: [
                {
                    name: "MENTAL ABILITY TEST (MAT)",
                    subjects: "Verbal and Non-verbal Reasoning, English Language",
                    focus: "Logical reasoning, pattern recognition, analytical thinking",
                    topics: ["Series completion", "Coding-decoding", "Analogy", "Classification", "Direction sense", "Blood relations"]
                },
                {
                    name: "SCHOLASTIC APTITUDE TEST (SAT)",
                    subjects: "Mathematics, Science, Social Science",
                    focus: "Conceptual understanding and application-based learning",
                    topics: ["Advanced mathematics", "Physics concepts", "Chemistry fundamentals", "Biology essentials", "History", "Geography", "Civics"]
                }
            ],
            features: [
                "Stage-wise preparation for NTSE",
                "Comprehensive study material with practice sets",
                "Regular scholarship tests and performance tracking",
                "Expert guidance for both MAT and SAT sections",
                "Time management and exam strategy sessions"
            ],
            benefits: [
                "National level recognition and scholarship",
                "Strong foundation for competitive exams",
                "Enhanced logical and analytical skills",
                "Early exposure to national level competition"
            ],
            // image: "/images/mat-sat.jpg",
            gradient: "from-green-500 to-emerald-600",
            icon: <FaCalculator className="text-4xl" />,
            bgColor: "bg-green-50"
        },
        {
            id: 4,
            title: "NDA Coaching",
            subtitle: "NATIONAL DEFENCE ACADEMY PREPARATION",
            tagline: "Join the Elite Defense Forces of India",
            batch: "OPEN FOR 2025-26 BATCH",
            description: "Comprehensive coaching program for NDA entrance examination conducted by UPSC. Prepare for a prestigious career in Indian Army, Navy, and Air Force.",
            subjects: [
                {
                    name: "MATHEMATICS",
                    topics: ["Algebra", "Matrices", "Determinants", "Trigonometry", "Analytical Geometry", "Statistics", "Probability"],
                    emphasis: "Problem-solving speed and accuracy"
                },
                {
                    name: "ENGLISH",
                    topics: ["Grammar", "Vocabulary", "Comprehension", "Error spotting", "Sentence improvement"],
                    emphasis: "Communication skills and language proficiency"
                },
                {
                    name: "GENERAL ABILITY TEST",
                    topics: [
                        "Physics: Mechanics, Optics, Thermodynamics",
                        "Chemistry: Basic concepts, Periodic table",
                        "Biology: Life processes, Human physiology",
                        "History: Indian history, World wars",
                        "Geography: Physical, Indian, World geography",
                        "Current Affairs: National and international events",
                        "General Knowledge: Awards, Sports, Books"
                    ],
                    emphasis: "Comprehensive knowledge and current awareness"
                }
            ],
            features: [
                "Written exam preparation and SSB interview guidance",
                "Physical fitness training schedule",
                "Current affairs updates and GK sessions",
                "Regular full-length mock tests",
                "Personality development and leadership training",
                "Expert faculty with defense background"
            ],
            // image: "/images/nda-coaching.jpg",
            gradient: "from-orange-500 to-red-600",
            icon: <FaRocket className="text-4xl" />,
            bgColor: "bg-orange-50"
        },
        {
            id: 5,
            title: "Olympiad Preparation",
            subtitle: "SCHOLARSHIP EXAMS FOR YOUNG LEARNERS",
            tagline: "Build Strong Foundation from Early Age with Olympiad Excellence",
            grades: "GRADES 1 TO 5",
            description: "Specialized coaching program for various national and international Olympiad exams. Develop competitive spirit, analytical thinking, and problem-solving skills from an early age.",
            subjects: [
                {
                    name: "SCIENCE",
                    focus: "Scientific temperament and curiosity",
                    topics: ["Living world", "Materials", "Natural phenomena", "Environmental science"]
                },
                {
                    name: "MATHEMATICS",
                    focus: "Logical thinking and numerical ability",
                    topics: ["Numbers", "Geometry", "Patterns", "Measurement", "Data handling"]
                },
                {
                    name: "ENGLISH",
                    focus: "Language skills and comprehension",
                    topics: ["Grammar", "Vocabulary", "Reading comprehension", "Creative writing"]
                },
                {
                    name: "MENTAL ABILITY",
                    focus: "Analytical and logical reasoning",
                    topics: ["Patterns", "Series", "Analogy", "Classification", "Puzzles"]
                }
            ],
            olympiads: [
                "National Science Olympiad (NSO)",
                "International Mathematics Olympiad (IMO)",
                "International English Olympiad (IEO)",
                "National Cyber Olympiad (NCO)",
                "International General Knowledge Olympiad (IGKO)"
            ],
            features: [
                "Age-appropriate learning methodology",
                "Interactive and fun-based learning approach",
                "Regular practice tests and worksheets",
                "Concept building through activities and games",
                "Individual attention and progress tracking",
                "Reward system to motivate young learners"
            ],
            batchStart: "New Batches Starting ",
            benefits: [
                "Early development of competitive spirit",
                "Enhanced logical and analytical skills",
                "Strong foundation for future academic success",
                "Exposure to national level competitions",
                "Improved problem-solving abilities"
            ],
            // image: "/images/olympiad.jpg",
            gradient: "from-yellow-500 to-amber-600",
            icon: <FaStar className="text-4xl" />,
            bgColor: "bg-yellow-50"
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
                <FaGraduationCap className="w-full h-full" />
            </motion.div>
        </>
    );

    return (
        <div className="font-sans text-gray-800 bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen">
            {/* Header Section */}
            <section className="relative py-20 px-6 bg-gradient-to-br from-white via-purple-50 to-blue-100 overflow-hidden">
                {/* <FloatingElements /> */}
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="inline-flex items-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full mb-6 shadow-lg"
                        >
                            <FaAward className="mr-2 text-yellow-300" />
                            <span className="font-semibold">Comprehensive Academic Programs</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                            Our Premier 
                            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                Academic Programs
                            </span>
                        </h1>
                        
                        <div className="inline-flex items-center bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full mb-8 shadow-lg border border-gray-200">
                            <FaChartLine className="mr-2 text-purple-600" />
                            <span className="text-xl font-semibold text-gray-700">Gateway to School Foundations</span>
                        </div>

                        <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                            Discover our specialized coaching programs designed to help students excel in competitive exams, 
                            build strong academic foundations, and achieve their career aspirations with expert guidance and comprehensive preparation.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Programs Grid */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="space-y-16"
                    >
                        {programs.map((program) => (
                            <motion.div
                                key={program.id}
                                variants={itemVariants}
                                className="group"
                            >
                                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 hover:shadow-3xl transition-all duration-500">
                                    <div className="grid lg:grid-cols-3 gap-0">
                                        {/* Program Header with Gradient */}
                                        <div className={`bg-gradient-to-br ${program.gradient} p-8 text-white lg:col-span-1 flex flex-col justify-center`}>
                                            <div className="text-center">
                                                <div className="inline-flex p-4 rounded-2xl bg-white/20 backdrop-blur-sm mb-6">
                                                    {program.icon}
                                                </div>
                                                <h2 className="text-3xl md:text-4xl font-extrabold mb-3">{program.title}</h2>
                                                <p className="text-xl opacity-90 mb-4">{program.subtitle}</p>
                                                
                                                {program.status && (
                                                    <span className="inline-block bg-white text-gray-900 px-4 py-2 rounded-full font-bold text-sm mb-3">
                                                        {program.status}
                                                    </span>
                                                )}
                                                
                                                {program.grades && (
                                                    <div className="bg-white/20 rounded-lg p-3 mb-3">
                                                        <span className="font-semibold">{program.grades}</span>
                                                    </div>
                                                )}
                                                
                                                {program.batch && (
                                                    <div className="bg-white/20 rounded-lg p-3">
                                                        <span className="font-semibold">{program.batch}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Program Content */}
                                        <div className="lg:col-span-2 p-8">
                                            <div className="mb-6">
                                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.tagline}</h3>
                                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                                    {program.description}
                                                </p>
                                            </div>

                                            {/* Program Specific Content */}
                                            <div className="space-y-6">
                                                {/* Features */}
                                                {program.features && (
                                                    <div>
                                                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                                            <FaStar className="text-yellow-500 mr-2" />
                                                            Program Features
                                                        </h4>
                                                        <div className="grid md:grid-cols-2 gap-3">
                                                            {program.features.map((feature, index) => (
                                                                <div key={index} className="flex items-start space-x-3">
                                                                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                                    <span className="text-gray-700">{feature}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Subjects */}
                                                {program.subjects && typeof program.subjects === 'object' && !Array.isArray(program.subjects) && (
                                                    <div>
                                                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                                            <FaBook className="text-blue-500 mr-2" />
                                                            Subjects Covered
                                                        </h4>
                                                        <div className="grid md:grid-cols-2 gap-4">
                                                            {Object.entries(program.subjects).map(([subject, topics]) => (
                                                                <div key={subject} className="bg-gray-50 rounded-lg p-4">
                                                                    <h5 className="font-bold text-gray-900 mb-2">{subject}</h5>
                                                                    <p className="text-gray-600 text-sm">{topics}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Tests for MAT+SAT */}
                                                {program.tests && (
                                                    <div>
                                                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                                            <FaCalculator className="text-green-500 mr-2" />
                                                            Examination Pattern
                                                        </h4>
                                                        <div className="space-y-4">
                                                            {program.tests.map((test, index) => (
                                                                <div key={index} className="bg-gray-50 rounded-lg p-4">
                                                                    <h5 className="font-bold text-gray-900 mb-2">{test.name}</h5>
                                                                    <p className="text-gray-700 mb-2"><strong>Subjects:</strong> {test.subjects}</p>
                                                                    <p className="text-gray-700 mb-2"><strong>Focus Areas:</strong> {test.focus}</p>
                                                                    <div className="flex flex-wrap gap-2">
                                                                        {test.topics.map((topic, idx) => (
                                                                            <span key={idx} className="bg-white px-3 py-1 rounded-full text-sm text-gray-600 border">
                                                                                {topic}
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Subjects Array for NDA and Olympiad */}
                                                {program.subjects && Array.isArray(program.subjects) && (
                                                    <div>
                                                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                                            <FaBook className="text-purple-500 mr-2" />
                                                            Curriculum Details
                                                        </h4>
                                                        <div className="grid md:grid-cols-2 gap-4">
                                                            {program.subjects.map((subject, index) => (
                                                                <div key={index} className="bg-gray-50 rounded-lg p-4">
                                                                    <h5 className="font-bold text-gray-900 mb-2">{subject.name}</h5>
                                                                    <p className="text-gray-700 mb-2 text-sm"><strong>Focus:</strong> {subject.focus || subject.emphasis}</p>
                                                                    <div className="flex flex-wrap gap-1">
                                                                        {subject.topics.slice(0, 6).map((topic, idx) => (
                                                                            <span key={idx} className="bg-white px-2 py-1 rounded text-xs text-gray-600 border">
                                                                                {topic}
                                                                            </span>
                                                                        ))}
                                                                        {/* {subject.topics.length > 6 && (
                                                                            <span className="bg-white px-2 py-1 rounded text-xs text-gray-500 border">
                                                                                +{subject.topics.length - 6} more
                                                                            </span>
                                                                        )} */}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Benefits */}
                                                {program.benefits && (
                                                    <div>
                                                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                                            <FaUsers className="text-green-500 mr-2" />
                                                            Key Benefits
                                                        </h4>
                                                        <div className="grid md:grid-cols-2 gap-3">
                                                            {program.benefits.map((benefit, index) => (
                                                                <div key={index} className="flex items-start space-x-3">
                                                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                                                    <span className="text-gray-700">{benefit}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Olympiad Specific */}
                                                {program.olympiads && (
                                                    <div>
                                                        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                                            <FaAward className="text-yellow-500 mr-2" />
                                                            Olympiad Exams Covered
                                                        </h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {program.olympiads.map((olympiad, index) => (
                                                                <span key={index} className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                                                                    {olympiad}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Additional Info */}
                                                {(program.duration || program.success || program.batchStart) && (
                                                    <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-6 border border-gray-200">
                                                        <h4 className="text-lg font-bold text-gray-900 mb-3">Program Highlights</h4>
                                                        <div className="space-y-2">
                                                            {program.duration && (
                                                                <p className="text-gray-700"><strong>Duration:</strong> {program.duration}</p>
                                                            )}
                                                            {program.success && (
                                                                <p className="text-gray-700"><strong>Success Rate:</strong> {program.success}</p>
                                                            )}
                                                            {program.batchStart && (
                                                                <p className="text-gray-700"><strong>Batch Information:</strong> {program.batchStart}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Final CTA Section */}
             <section className="py-16 px-6 bg-gradient-to-br from-gray-900 to-purple-900">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-extrabold text-white mb-6">
                            Ready to Start Your Journey?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Join thousands of successful students who have achieved their academic goals with Matrix Foundatex
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.a
                                href="tel:+918147500862"
                                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-gray-900 font-bold px-8 py-4 rounded-2xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3"
                                whileHover={{ scale: 1.05 }}
                            >
                                <FaPhone />
                                Call Now
                            </motion.a>
                            <motion.a
                                href="mailto:md@matrixfoundatex.com"
                                className="bg-white text-gray-900 font-bold px-8 py-4 rounded-2xl hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 border border-gray-300"
                                whileHover={{ scale: 1.05 }}
                            >
                                <FaEnvelope />
                                Send Email
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Programs;