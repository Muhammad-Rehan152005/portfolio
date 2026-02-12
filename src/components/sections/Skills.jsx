import { motion } from "framer-motion";
import { Code2, PenTool, Terminal, Layout, Smartphone, Share2, Database, Globe, Cpu, Layers } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
    { name: "Kotlin", icon: <Code2 className="w-5 h-5 text-purple-400" /> },
    { name: "Jetpack Compose", icon: <Layout className="w-5 h-5 text-blue-400" /> },
    { name: "XML Layouts", icon: <Code2 className="w-5 h-5 text-orange-400" /> },
    { name: "Android Studio", icon: <Smartphone className="w-5 h-5 text-green-400" /> },
    { name: "Git & GitHub", icon: <Share2 className="w-5 h-5 text-white" /> },
    { name: "Firebase", icon: <Database className="w-5 h-5 text-yellow-500" /> },
    { name: "REST APIs", icon: <Globe className="w-5 h-5 text-cyan-400" /> },
    { name: "MVVM Architecture", icon: <Layers className="w-5 h-5 text-pink-400" /> },
    { name: "Coroutines", icon: <Cpu className="w-5 h-5 text-red-400" /> },
    { name: "Material Design 3", icon: <PenTool className="w-5 h-5 text-indigo-400" /> },
];

const duplicatedSkills = [...skills, ...skills];

export const Skills = () => {
    const containerRef = useRef(null);
    const headerRef = useRef(null);
    const rowsRef = useRef(null);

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
            .from(rowsRef.current, {
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power2.out",
            }, "-=0.4");

    }, { scope: containerRef });

    return (
        <section ref={containerRef} id="skills" className="py-24 bg-secondary/5 overflow-hidden">
            <div className="container px-4 mx-auto mb-16">
                <div ref={headerRef} className="text-center">
                    <span className="text-primary font-medium tracking-wider uppercase text-sm block">Expertise</span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-6 text-foreground inline-block">Skills & Technologies</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto block">
                        A robust toolset tailored for modern mobile development, from high-performance production code to seamless UI/UX.
                    </p>
                </div>
            </div>

            {/* Marquee Container */}
            <div ref={rowsRef} className="relative w-full flex flex-col gap-8">
                {/* Row 1: Left to Right */}
                <div className="flex overflow-hidden mask-linear-fade">
                    <motion.div
                        className="flex gap-4 pr-4"
                        animate={{ x: [0, -1000] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 20,
                        }}
                    >
                        {duplicatedSkills.map((skill, idx) => (
                            <div
                                key={`row1-${idx}`}
                                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 whitespace-nowrap hover:bg-white/10 hover:border-primary/50 transition-colors"
                            >
                                {skill.icon}
                                <span className="font-medium text-lg">{skill.name}</span>
                            </div>
                        ))}
                    </motion.div>
                    <motion.div
                        className="flex gap-4 pr-4"
                        animate={{ x: [0, -1000] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 20,
                        }}
                    >
                        {duplicatedSkills.map((skill, idx) => (
                            <div
                                key={`row1-dup-${idx}`}
                                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 whitespace-nowrap hover:bg-white/10 hover:border-primary/50 transition-colors"
                            >
                                {skill.icon}
                                <span className="font-medium text-lg">{skill.name}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Row 2: Right to Left */}
                <div className="flex overflow-hidden mask-linear-fade">
                    <motion.div
                        className="flex gap-4 pr-4"
                        animate={{ x: [-1000, 0] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 25,
                        }}
                    >
                        {duplicatedSkills.map((skill, idx) => (
                            <div
                                key={`row2-${idx}`}
                                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 whitespace-nowrap hover:bg-white/10 hover:border-primary/50 transition-colors"
                            >
                                {skill.icon}
                                <span className="font-medium text-lg">{skill.name}</span>
                            </div>
                        ))}
                    </motion.div>
                    <motion.div
                        className="flex gap-4 pr-4"
                        animate={{ x: [-1000, 0] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 25,
                        }}
                    >
                        {duplicatedSkills.map((skill, idx) => (
                            <div
                                key={`row2-dup-${idx}`}
                                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 whitespace-nowrap hover:bg-white/10 hover:border-primary/50 transition-colors"
                            >
                                {skill.icon}
                                <span className="font-medium text-lg">{skill.name}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            <style jsx>{`
                .mask-linear-fade {
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }
            `}</style>
        </section>
    );
};
