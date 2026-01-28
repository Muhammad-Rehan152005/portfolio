import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, Loader2 } from "lucide-react";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export const Contact = () => {
    const formRef = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY
        // You generally want to put these in a .env file, but for a quick setup:
        // Replace these placeholders with your actual EmailJS credentials.
        const serviceId = "service_c81rutf";
        const templateId = "template_uhk5lhr";
        const publicKey = "FCO0JhCRr05yttHvT";

        try {
            // We pass the form reference natively to EmailJS
            await emailjs.sendForm(
                serviceId,
                templateId,
                formRef.current,
                publicKey
            );

            alert("Message sent successfully! I'll get back to you soon.");
            setFormState({ name: "", email: "", subject: "", message: "" });
        } catch (error) {
            console.error("EmailJS Error:", error);
            alert("Failed to send message. Please try again or email me directly.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 border-t border-white/10 bg-black/20">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Have a project in mind or just want to chat? Fill out the form below and I'll get back to you as soon as possible.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-card/50 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
                                <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                                <div className="space-y-4">
                                    <a href="mailto:rehan.muhammad152005@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Mail className="w-5 h-5 text-primary" />
                                        </div>
                                        <span>rehan.muhammad152005@gmail.com</span>
                                    </a>
                                    <div className="flex items-center gap-4 text-muted-foreground">
                                        <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                                            <Github className="w-5 h-5 text-secondary-foreground" />
                                        </div>
                                        <a href="https://github.com/Muhammad-Rehan152005" className="hover:text-white transition-colors">Muhammad-Rehan152005</a>
                                    </div>
                                    <div className="flex items-center gap-4 text-muted-foreground">
                                        <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                                            <Linkedin className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <a href="https://www.linkedin.com/in/muhammad-rehan-539776363" className="hover:text-blue-400 transition-colors">Muhammad Rehan</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 bg-card/50 backdrop-blur-sm border border-white/10 p-8 rounded-2xl">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formState.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formState.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formState.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" />
                                        Send Message
                                    </>
                                )}
                            </button>
                        </form>
                    </div>


                </motion.div>
            </div >
        </section >
    );
};
