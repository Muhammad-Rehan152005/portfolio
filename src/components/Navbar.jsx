import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants = {
        closed: {
            opacity: 0,
            y: -20,
            transition: {
                staggerChildren: 0.05,
                staggerDirection: -1
            }
        },
        open: {
            opacity: 1,
            y: 0,
            transition: {
                staggerChildren: 0.07,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        closed: { opacity: 0, y: -20 },
        open: { opacity: 1, y: 0 }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-md border-b border-white/10">
            <div className="container px-6 py-4 mx-auto flex items-center justify-between">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-primary"
                >
                    Muhammad Rehan
                </motion.div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#projects"
                        className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                    >
                        Projects
                    </motion.a>
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#skills"
                        className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                    >
                        Skills
                    </motion.a>

                    <div className="h-6 w-px bg-white/10 mx-2" />

                    <div className="flex items-center gap-4">
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            href="https://github.com/Muhammad-Rehan152005"
                            target="_blank"
                            rel="noreferrer"
                            className="text-muted-foreground hover:text-white transition-colors"
                        >
                            <Github className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            href="https://www.linkedin.com/in/muhammad-rehan-539776363"
                            target="_blank"
                            rel="noreferrer"
                            className="text-muted-foreground hover:text-blue-400 transition-colors"
                        >
                            <Linkedin className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            href="mailto:rehan.muhammad152005@gmail.com"
                            className="text-muted-foreground hover:text-green-400 transition-colors"
                        >
                            <Mail className="w-5 h-5" />
                        </motion.a>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6"
                    >
                        <motion.a
                            variants={itemVariants}
                            href="#projects"
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                            Projects
                        </motion.a>
                        <motion.a
                            variants={itemVariants}
                            href="#skills"
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                            Skills
                        </motion.a>
                        <motion.a
                            variants={itemVariants}
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                            Contact
                        </motion.a>

                        <motion.div variants={itemVariants} className="h-px bg-white/10 w-full" />

                        <motion.div variants={itemVariants} className="flex items-center gap-6 justify-center">
                            <a href="https://github.com/Muhammad-Rehan152005" target="_blank" rel="noreferrer">
                                <Github className="w-6 h-6 text-muted-foreground hover:text-white transition-colors" />
                            </a>
                            <a href="https://www.linkedin.com/in/muhammad-rehan-539776363" target="_blank" rel="noreferrer">
                                <Linkedin className="w-6 h-6 text-muted-foreground hover:text-blue-400 transition-colors" />
                            </a>
                            <a href="mailto:rehan.muhammad152005@gmail.com">
                                <Mail className="w-6 h-6 text-muted-foreground hover:text-green-400 transition-colors" />
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
