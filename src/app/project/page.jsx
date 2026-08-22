"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { motion } from 'framer-motion' // Import motion
import { projects } from './projects'

const DESCRIPTION_LIMIT = 150

// Separate card component so each card has its own expand/collapse state
const ProjectCard = ({ project, index, cardVariants }) => {
    const [expanded, setExpanded] = useState(false)
    const isLong = project.description.length > DESCRIPTION_LIMIT
    const displayText =
        isLong && !expanded
            ? project.description.slice(0, DESCRIPTION_LIMIT).trimEnd() + '...'
            : project.description

    return (
        <motion.div
            className="bg-[#11161b] border border-white/10 rounded-xl overflow-hidden hover:border-[#c8f169]/70 transition-all duration-300 p-2.5 cursor-pointer"
            variants={cardVariants}
            whileHover="hover"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
        >
            <div className="relative h-48">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="rounded-2xl object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={index < 3}
                />
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-[#c8f169]">{project.title}</h3>

                <p className="text-gray-300 mb-1">
                    {displayText}
                </p>
                {isLong && (
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation()
                            setExpanded((prev) => !prev)
                        }}
                        className="text-[#c8f169] text-sm font-medium mb-4 hover:underline focus:outline-none"
                    >
                        {expanded ? 'Read Less' : 'Read More'}
                    </button>
                )}
                {!isLong && <div className="mb-4" />}

                <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                        <motion.span
                            key={i}
                            className="px-3 py-1 bg-white/[0.06] text-gray-300 rounded-full text-sm border border-white/10"
                            whileHover={{ scale: 1.1, backgroundColor: 'rgba(59, 130, 246, 0.4)' }}
                        >
                            {tech}
                        </motion.span>
                    ))}
                </div>
                <div className="flex gap-4">
                    <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white/[0.08] rounded-lg hover:bg-white/[0.14] transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FaGithub />
                        GitHub Profile
                    </motion.a>
                    <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-[#c8f169] text-[#090c10] rounded-lg hover:bg-[#d9f58d] transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FaExternalLinkAlt />
                        Live Demo
                    </motion.a>
                </div>
            </div>
        </motion.div>
    )
}

const ProjectPage = () => {
    // Variants for the main container to stagger children
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15, // Delay between each project card animation
            }
        }
    };

    // Variants for individual project cards
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            }
        },
        hover: {
            scale: 1.03, // Slight scale up on hover
            boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)", // Subtle shadow
            transition: { duration: 0.2 }
        }
    };

    // Variants for the heading
    const headingVariants = {
        hidden: { opacity: 0, y: -50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <main className="developer-grid min-h-screen bg-[#090c10] text-white py-16">
            <div className="max-w-7xl mx-auto px-4">
                <motion.h1
                    className="text-4xl md:text-6xl font-bold tracking-tight mb-12"
                    initial="hidden"
                    animate="visible"
                    variants={headingVariants}
                >
                    <span className="block text-sm uppercase tracking-[0.25em] text-[#c8f169] mb-4">Selected work</span>
                    My Projects
                </motion.h1>
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants} // Apply stagger to the grid container
                >
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            project={project}
                            index={index}
                            cardVariants={cardVariants}
                        />
                    ))}
                </motion.div>
            </div>
        </main>
    )
}

export default ProjectPage