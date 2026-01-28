import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="py-8 border-t border-white/10 bg-black/40 backdrop-blur-sm">
            <div className="container px-4 mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex flex-col items-center md:items-start gap-1">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Muhammad Rehan. All rights reserved.
                    </p>
                    <p className="text-xs text-muted-foreground/60">
                        Built with React, TailwindCSS & Framer Motion.
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    <a
                        href="https://github.com/Muhammad-Rehan152005"
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-white transition-colors"
                        aria-label="GitHub"
                    >
                        <Github className="w-5 h-5" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/muhammad-rehan-539776363"
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-blue-400 transition-colors"
                        aria-label="LinkedIn"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                        href="mailto:rehan.muhammad152005@gmail.com"
                        className="text-muted-foreground hover:text-green-400 transition-colors"
                        aria-label="Email"
                    >
                        <Mail className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
};
