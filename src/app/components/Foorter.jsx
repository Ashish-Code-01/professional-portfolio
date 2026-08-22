"use client"
import Link from 'next/link'
import { FaGithub, FaInstagram } from 'react-icons/fa'
import { motion } from 'framer-motion'

const Footer = () => {

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    const socialIconVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300 } },
    };

    return (
        <footer className="bg-[#090c10] text-gray-300 border-t border-white/10">
            <motion.div
                className="max-w-6xl mx-auto px-4 py-12"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }} >
                <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_auto] items-start gap-10">
                    <motion.div variants={itemVariants}>
                        <Link href="/" className="flex items-center gap-2 text-white text-base font-bold tracking-tight">
                            <span className="flex items-center justify-center w-8 h-8 rounded-md bg-[#c8f169] text-[#090c10] font-black">AV</span>
                            <span>Ashish<span className="text-[#c8f169]">.</span></span>
                        </Link>
                        <p className="text-sm text-gray-500 mt-4 max-w-xs">Building useful digital products with thoughtful interfaces and dependable code.</p>
                    </motion.div>
                    <motion.div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm" variants={containerVariants}>
                        <motion.div variants={itemVariants}>
                            <Link href="/" className="hover:text-[#c8f169] transition-colors">
                                Home
                            </Link>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <Link href="/about" className="hover:text-[#c8f169] transition-colors">
                                About
                            </Link>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <Link href="/project" className="hover:text-[#c8f169] transition-colors">
                                Projects
                            </Link>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <Link href="/contact" className="hover:text-[#c8f169] transition-colors">
                                Contact
                            </Link>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <Link href="/services" className="hover:text-[#c8f169] transition-colors">
                                Services
                            </Link>
                        </motion.div>
                        <motion.div variants={itemVariants}>
                            <Link href="/blog" className="hover:text-[#c8f169] transition-colors">
                                Blog
                            </Link>
                        </motion.div>
                    </motion.div>
                    <motion.div className="flex gap-4" variants={containerVariants}>
                        <motion.a
                            href="https://github.com/Ashish-Code-01"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#c8f169] transition-colors"
                            aria-label="GitHub"
                            variants={socialIconVariants}
                        >
                            <FaGithub size={24} />
                        </motion.a>
                        <motion.a
                            href="https://instagram.com/ashish_s_vishw.akarma"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#c8f169] transition-colors"
                            aria-label="Instagram"
                            variants={socialIconVariants}
                        >
                            <FaInstagram size={24} />
                        </motion.a>
                    </motion.div>
                </div>
                <motion.div
                    className="mt-10 pt-6 border-t border-white/10 text-center"
                    variants={itemVariants}
                >
                    <p className="text-sm">
                        © {new Date().getFullYear()} Ashish Vishwakarma. All rights reserved.
                    </p>
                </motion.div>
            </motion.div>
        </footer>
    )
}

export default Footer