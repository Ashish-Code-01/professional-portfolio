"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'

const Navbar = () => {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className='sticky top-0 flex items-center bg-[#090c10]/95 backdrop-blur-md border-b border-white/10 w-full z-50'>
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className='flex justify-between items-center h-20 w-full max-w-6xl mx-auto px-4'
            >
                <Link href="/" className="flex items-center gap-3 text-white text-base tracking-tight" aria-label="Ashish Vishwakarma home">
                    <span className="flex items-center justify-center w-9 h-9 rounded-md bg-[#c8f169] text-[#090c10] font-black">AV</span>
                    <span className="hidden sm:inline font-semibold">Ashish<span className="text-[#c8f169]">.</span></span>
                </Link>
                {/* Hamburger for mobile */}
                <div className="absolute right-4 md:hidden">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="flex flex-col justify-center items-center w-10 h-10 rounded-md border border-white/10 hover:border-[#c8f169]/70 transition-colors"
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        <span className={`block w-7 h-1 bg-white mb-1 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-7 h-1 bg-white mb-1 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block w-7 h-1 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>
                {/* Desktop Menu */}
                <div className='hidden md:block'>
                    <ul className='flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10'>
                        <li>
                            <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} className={`nav-link${pathname === '/' ? ' nav-link-active' : ''}`}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" aria-current={pathname === '/about' ? 'page' : undefined} className={`nav-link${pathname === '/about' ? ' nav-link-active' : ''}`}>
                                About Me
                            </Link>
                        </li>
                        <li>
                            <Link href="/project" aria-current={pathname === '/project' ? 'page' : undefined} className={`nav-link${pathname === '/project' ? ' nav-link-active' : ''}`}>
                                Projects
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined} className={`nav-link${pathname === '/contact' ? ' nav-link-active' : ''}`}>
                                Contact Me
                            </Link>
                        </li>
                        <li>
                            <Link href="/services" aria-current={pathname === '/services' ? 'page' : undefined} className={`nav-link${pathname === '/services' ? ' nav-link-active' : ''}`}>
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link href="/blog" aria-current={pathname === '/blog' ? 'page' : undefined} className={`nav-link${pathname === '/blog' ? ' nav-link-active' : ''}`}>
                                Blog
                            </Link>
                        </li>
                    </ul>
                </div>
                {/* Mobile Menu */}
                {menuOpen && (
                    <div id="mobile-navigation" className="absolute top-16 left-0 w-full bg-[#11161b] border-b border-[#c8f169]/30 shadow-2xl md:hidden z-[100]">
                        <ul className='flex flex-col items-center gap-6 py-6'>
                            <li>
                                <Link href="/" className={`nav-link${pathname === '/' ? ' text-white ' : ''}`} onClick={() => setMenuOpen(false)}>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className={`nav-link${pathname === '/about' ? ' text-white ' : ''}`} onClick={() => setMenuOpen(false)}>
                                    About Me
                                </Link>
                            </li>
                            <li>
                                <Link href="/project" className={`nav-link${pathname === '/project' ? ' text-white ' : ''}`} onClick={() => setMenuOpen(false)}>
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className={`nav-link${pathname === '/contact' ? ' text-white ' : ''}`} onClick={() => setMenuOpen(false)}>
                                    Contact Me
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className={`nav-link${pathname === '/services' ? ' text-white ' : ''}`} onClick={() => setMenuOpen(false)}>
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className={`nav-link${pathname === '/blog' ? ' nav-link-active' : ''}`} onClick={() => setMenuOpen(false)}>
                                    Blog
                                </Link>
                            </li>
                        </ul>
                    </div>
                )}
            </motion.div>
        </nav>
    )
}

export default Navbar
