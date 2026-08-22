"use client"
import React from 'react'
import Image from 'next/image'
import { FaCode, FaServer, FaDatabase, FaMobileAlt, FaJs, FaCloud, FaCreditCard, FaSitemap, FaComments, FaUserTie, FaUsers, FaBook, FaGamepad, FaPenNib, FaCoffee } from 'react-icons/fa'
import { SiCplusplus, SiDocker, SiRedis } from 'react-icons/si'
import profile_photo from "../../../public/asset/profilephoto.jpg"
import { motion } from 'framer-motion' // Import motion

const AboutPage = () => {
    const skills = [
        { name: 'Frontend Development', icon: <FaCode size={24} />, description: 'HTML, CSS, JavaScript, React.js, and Next.js' },
        { name: 'Backend Development', icon: <FaServer size={24} />, description: 'Node.js, Express.js, and Flask' },
        { name: 'Database Management', icon: <FaDatabase size={24} />, description: 'MongoDB and MySQL' },
        { name: 'Caching & Data Stores', icon: <SiRedis size={24} />, description: 'Redis, caching, sessions, and queues' },
        { name: 'Containerization', icon: <SiDocker size={24} />, description: 'Docker and Docker Compose' },
        { name: 'Hosting & Deployment', icon: <FaCloud size={24} />, description: 'Vercel, Netlify, Render, Hostinger, AWS, Cloudflare, and Kubernetes' },
        { name: 'Payment Integration', icon: <FaCreditCard size={24} />, description: 'Stripe and Razorpay' },
        { name: 'System Design', icon: <FaSitemap size={24} />, description: 'Intermediate: APIs, scalability, caching, and service architecture' },
        { name: 'Mobile Development', icon: <FaMobileAlt size={24} />, description: 'React Native and Expo' },
    ]

    const softSkills = [
        { name: 'Clear Communication', icon: <FaComments size={24} />, description: 'I explain ideas clearly and keep communication open throughout a project.' },
        { name: 'Leadership', icon: <FaUserTie size={24} />, description: 'I take ownership, make thoughtful decisions, and help projects move forward.' },
        { name: 'Team Collaboration', icon: <FaUsers size={24} />, description: 'I enjoy collaborating with designers, developers, and stakeholders to solve problems.' },
    ]

    const hobbies = [
        { name: 'Reading Books', icon: <FaBook size={24} />, description: 'Reading in my free time helps me learn, reflect, and discover new perspectives.' },
        { name: 'Gaming', icon: <FaGamepad size={24} />, description: 'Gaming is how I reset and refresh my mood after a focused work session.' },
        { name: 'Writing Thoughts', icon: <FaPenNib size={24} />, description: 'Writing helps me organize ideas and capture the thoughts behind my work.' },
        { name: 'Coffee & Code', icon: <FaCoffee size={24} />, description: 'A good cup of coffee is part of my favorite focused coding routine.' },
    ]

    const Programinglanuage = [
        { name: 'JavaScript', icon: <FaJs size={24} />, description: 'Advanced' },
        { name: 'C++', icon: <SiCplusplus size={24} />, description: 'Intermediate' },
        { name: 'Python', icon: <span className="text-yellow-400 font-bold text-2xl">Py</span>, description: 'Intermediate' }
    ]

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1, // Stagger children animations
            }
        }
    };

    const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 10,
                stiffness: 100,
                when: "beforeChildren", // Animate parent before children
                staggerChildren: 0.1,
            }
        }
    };

    const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                ease: "easeOut"
            }
        },
        hover: {
            scale: 1.03,
            boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)",
            transition: { duration: 0.2 }
        }
    };

    return (
        <motion.main
            className="developer-grid min-h-screen bg-[#090c10] text-white py-16"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <div className="max-w-7xl mx-auto px-4">
                {/* Hero Section */}
                <motion.section
                    className="mb-16"
                    variants={sectionVariants}
                >
                    <motion.h1
                        className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
                        variants={textVariants}
                    >
                        About Me
                    </motion.h1>
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <motion.div className="flex-1" variants={containerVariants}>
                            <motion.p
                                className="text-gray-300 text-lg leading-8 mb-4"
                                variants={textVariants}
                            >
                                Hi, I'm Ashish Vishwakarma, a passionate Full Stack Developer based in India. I specialize in building exceptional websites, applications, and everything in between.
                            </motion.p>
                            <motion.p
                                className="text-gray-300 text-lg leading-8 mb-4"
                                variants={textVariants}
                            >
                                With over 3 years of experience in web development, I've worked on various projects ranging from small business websites to complex web applications.
                            </motion.p>
                            <motion.p
                                className="text-gray-300 text-lg leading-8"
                                variants={textVariants}
                            >
                                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through technical blogs.
                            </motion.p>
                        </motion.div>
                        <motion.div
                            className="relative w-full md:w-1/3 aspect-square rounded-2xl border border-white/10 shadow-[16px_16px_0_#c8f169]"
                            variants={imageVariants}
                        >
                            <Image
                                src={profile_photo}
                                alt="Ashish Vishwakarma"
                                fill
                                className="rounded-2xl object-cover"
                                priority // Improves LCP for this important image
                            />
                        </motion.div>
                    </div>
                </motion.section>

                {/* Skills Section */}
                <motion.section
                    className="mt-16"
                    variants={sectionVariants}
                >
                    <motion.h2
                        className="text-3xl font-bold tracking-tight mb-8"
                        variants={textVariants}
                    >
                        My Skills
                    </motion.h2>
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                        variants={containerVariants} // Stagger for skill cards
                    >
                        {skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                                variants={cardVariants}
                                whileHover="hover"
                            >
                                <div className="text-[#c8f169] mb-4">{skill.icon}</div>
                                <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                                <p className="text-gray-400">{skill.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.h2
                        className="text-3xl font-bold mt-8 mb-8"
                        variants={textVariants}
                    >
                        Programming Language
                    </motion.h2>
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                        variants={containerVariants} // Stagger for language cards
                    >
                        {Programinglanuage.map((lang, index) => (
                            <motion.div
                                key={index}
                                className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                                variants={cardVariants}
                                whileHover="hover"
                            >
                                <div className="text-[#c8f169] mb-4">{lang.icon}</div>
                                <h3 className="text-xl font-semibold mb-2">{lang.name}</h3>
                                <p className="text-gray-400">{lang.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.section>


                {/* Git & GitHub Section */}
                <motion.section
                    className="mt-16"
                    variants={sectionVariants}
                >
                    <motion.h2
                        className="text-3xl font-bold mb-8"
                        variants={textVariants}
                    >
                        Version Control
                    </motion.h2>
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                        variants={containerVariants} // Stagger for Git/GitHub cards
                    >
                        <motion.div
                            className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                            variants={cardVariants}
                            whileHover="hover"
                        >
                            <div className="text-[#c8f169] mb-4 text-3xl">
                                <span className="font-bold">Git</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Git</h3>
                            <p className="text-gray-400">Version control system for tracking changes in source code during software development.</p>
                        </motion.div>
                        <motion.div
                            className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                            variants={cardVariants}
                            whileHover="hover"
                        >
                            <div className="text-[#c8f169] mb-4 text-3xl">
                                <span className="font-bold">GitHub</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">GitHub</h3>
                            <p className="text-gray-400">Platform for hosting and collaborating on Git repositories, enabling open-source and team development.</p>
                        </motion.div>
                    </motion.div>
                </motion.section>


                {/* Soft Skills Section */}
                <motion.section
                    className="mt-16"
                    variants={sectionVariants}
                >
                    <motion.h2
                        className="text-3xl font-bold tracking-tight mb-8"
                        variants={textVariants}
                    >
                        How I Work
                    </motion.h2>
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        variants={containerVariants}
                    >
                        {softSkills.map((skill, index) => (
                            <motion.div
                                key={index}
                                className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                                variants={cardVariants}
                                whileHover="hover"
                            >
                                <div className="text-[#c8f169] mb-4">{skill.icon}</div>
                                <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
                                <p className="text-gray-400 leading-7">{skill.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.section>

                {/* Hobbies Section */}
                <motion.section
                    className="mt-16"
                    variants={sectionVariants}
                >
                    <motion.h2
                        className="text-3xl font-bold tracking-tight mb-8"
                        variants={textVariants}
                    >
                        Beyond the Code
                    </motion.h2>
                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                        variants={containerVariants}
                    >
                        {hobbies.map((hobby, index) => (
                            <motion.div
                                key={index}
                                className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                                variants={cardVariants}
                                whileHover="hover"
                            >
                                <div className="text-[#c8f169] mb-4">{hobby.icon}</div>
                                <h3 className="text-xl font-semibold mb-2">{hobby.name}</h3>
                                <p className="text-gray-400 leading-7">{hobby.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.section>

                {/* Education section */}
                <motion.section
                    className="mt-16"
                    variants={sectionVariants}
                >
                    <motion.h2
                        className="text-3xl font-bold mb-8"
                        variants={textVariants}
                    >
                        Education
                    </motion.h2>
                    <motion.div
                        className="space-y-8"
                        variants={containerVariants} // Stagger for education cards
                    >
                        <motion.div
                            className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                            variants={cardVariants}
                            whileHover="hover"
                        >
                            <h3 className="text-xl font-semibold text-[#c8f169]">Bachelor of Science in Computer Science</h3>
                            <p className="text-lg text-gray-300 mt-2">Seth M.K. Degree College of Science</p>
                            <p className="text-gray-400">2025 - 2028</p>
                            <p className="text-gray-400 mt-2">Percentage: On-Going</p>
                        </motion.div>

                        <motion.div
                            className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                            variants={cardVariants}
                            whileHover="hover"
                        >
                            <h3 className="text-xl font-semibold text-[#c8f169]">Higher Secondary Education (12th)</h3>
                            <p className="text-lg text-gray-300 mt-2">Vidya Varidhi Vidalaya & jr. college, Mumbai</p>
                            <p className="text-gray-400">2024 - 2025</p>
                            <p className="text-gray-400 mt-2">Percentage: 53.33%</p>
                        </motion.div>

                        <motion.div
                            className="p-6 rounded-xl bg-[#11161b] border border-white/10 backdrop-blur-sm hover:border-[#c8f169]/70 transition-colors"
                            variants={cardVariants}
                            whileHover="hover"
                        >
                            <h3 className="text-xl font-semibold text-[#c8f169]">Secondary Education (10th)</h3>
                            <p className="text-lg text-gray-300 mt-2">Sant leela Shaha High School & jr. college, Mumbai</p>
                            <p className="text-gray-400">2022 - 2023</p>
                            <p className="text-gray-400 mt-2">Percentage: 77.60%</p>
                        </motion.div>
                    </motion.div>
                </motion.section>
            </div>
        </motion.main>
    )
}

export default AboutPage