import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, Smartphone } from "lucide-react";
import { useState, useRef } from "react";
import { Tilt } from 'react-tilt';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const defaultTiltOptions = {
    reverse: false,
    max: 15,
    perspective: 1000,
    scale: 1.02,
    speed: 1000,
    transition: true,
    axis: null,
    reset: true,
    easing: "cubic-bezier(.03,.98,.52,.99)",
}

const projects = [
    {
        id: 1,
        title: "EcoMarket",
        description: "A sustainable e-commerce Android application built with MVVM architecture. Features real-time product updates and secure payment integration.",
        fullDescription: "EcoMarket addresses the growing need for sustainable shopping. Built entirely with Kotlin and Jetpack Compose, it features a custom design system, offline caching with Room, and real-time order tracking via Firebase. The payment gateway utilizes Stripe for secure transactions.",
        tags: ["Kotlin", "MVVM", "Coroutines"],
        techStack: ["Kotlin", "Jetpack Compose", "Room Database", "Firebase Auth", "Stripe API", "Hilt DI"],
        techStack: ["Kotlin", "Jetpack Compose", "Room Database", "Firebase Auth", "Stripe API", "Hilt DI"],
        gradient: "from-orange-500/20 to-amber-500/20",
    },
    {
        id: 2,
        title: "TaskMaster",
        description: "Productivity powerhouse featuring a modern UI built entirely with Jetpack Compose. Includes local database caching and cloud sync.",
        fullDescription: "TaskMaster redefines productivity on Android. It leverages the latest Material Design 3 guidelines for a stunning UI. Under the hood, it uses WorkManager for reliable background syncing and DataStore for user preferences.",
        tags: ["Jetpack Compose", "Room DB", "Hilt"],
        techStack: ["Jetpack Compose", "Material 3", "WorkManager", "DataStore", "Retrofit", "Google Tasks API"],
        gradient: "from-amber-500/20 to-yellow-500/10",
    },
    {
        id: 3,
        title: "ChatPulse",
        description: "Real-time messaging platform supporting multimedia sharing and group chats. Optimized for performance and low latency.",
        fullDescription: "ChatPulse is a high-performance chat application. It uses WebSockets for instant message delivery and WebRTC for voice/video calls. The UI is optimized for smooth scrolling even with thousands of messages.",
        tags: ["Kotlin", "Firebase", "WebSockets"],
        techStack: ["Kotlin", "Firebase Realtime DB", "WebSockets", "WebRTC", "Glide", "Coil"],
        gradient: "from-orange-400/20 to-rose-400/20",
    },
];

export const Projects = () => {
    const [selectedId, setSelectedId] = useState(null);
    const containerRef = useRef(null);
    const headerRef = useRef(null);
    const gridRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
            },
        });

        tl.from(headerRef.current.children, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
        })
            .from(gridRef.current.children, {
                y: 100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
            }, "-=0.5");
    }, { scope: containerRef });


    return (
        <section ref={containerRef} id="projects" className="py-20">
            <div className="container px-4 mx-auto">
                <div ref={headerRef} className="text-center mb-16">
                    <span className="text-primary font-medium tracking-wider uppercase text-sm block">Portfolio</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 block">Featured Projects</h2>
                </div>

                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, idx) => (
                        <div key={project.id} className="h-full">
                            <Tilt options={defaultTiltOptions} className="h-full">
                                <motion.div
                                    layoutId={`card-${project.id}`}
                                    onClick={() => setSelectedId(project.id)}
                                    className="group relative bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-colors cursor-pointer h-full"
                                >
                                    <div className={`h-48 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />

                                    <div className="p-6">
                                        <motion.h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</motion.h3>
                                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.tags.map((tag) => (
                                                <span key={tag} className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </Tilt>
                        </div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedId(null)}
                                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            />

                            {/* Modal */}
                            {projects.map(project => project.id === selectedId && (
                                <motion.div
                                    layoutId={`card-${project.id}`}
                                    key={project.id}
                                    className="w-full max-w-2xl bg-card border border-white/10 rounded-2xl overflow-hidden relative z-10 shadow-2xl"
                                >
                                    <button
                                        onClick={() => setSelectedId(null)}
                                        className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-white/10 text-white/50 hover:text-white transition-colors z-20"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>

                                    <div className={`h-48 bg-gradient-to-br ${project.gradient} opacity-20`} />

                                    <div className="p-8">
                                        <motion.h3 className="text-3xl font-bold mb-4">{project.title}</motion.h3>
                                        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                            {project.fullDescription}
                                        </p>

                                        <div className="mb-8">
                                            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">Tech Stack</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {project.techStack.map((tech) => (
                                                    <span key={tech} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm border border-white/5">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                                            <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                                                <ExternalLink className="w-4 h-4" /> Live Demo
                                            </button>
                                            <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-colors border border-white/10">
                                                <Github className="w-4 h-4" /> View Code
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};
