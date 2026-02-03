import { motion } from "motion/react";

export default function Contact() {
    return (
        <footer id="contact" className="py-24 px-6 md:px-20 max-w-[1400px] mx-auto border-t border-black/5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-20">
                <div className="space-y-8">
                    <motion.h2
                        className="text-6xl font-black text-ink-blue tracking-tighter leading-[0.9]"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        Let's build with <span className="text-primary italic">intent.</span>
                    </motion.h2>
                    <p className="text-ink-blue/60 text-xl max-w-md">Currently available for senior architectural consulting and technical leadership roles.</p>
                    <div className="flex gap-4">
                        {["alternate_email", "hub", "share"].map((icon, i) => (
                            <motion.div
                                key={icon}
                                className="size-14 rounded-2xl bg-white border border-black/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <span className="material-symbols-outlined">{icon}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.div
                    className="bg-white p-10 rounded-[2.5rem] border border-black/5 shadow-xl"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-ink-blue/40">Inquiry Subject</label>
                            <input
                                className="w-full bg-off-white border-transparent rounded-xl p-4 focus:ring-primary focus:border-primary outline-none text-ink-blue font-bold transition-all focus:shadow-lg"
                                placeholder="Technical Architecture Review"
                                type="text"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-ink-blue/40">Details</label>
                            <textarea
                                className="w-full bg-off-white border-transparent rounded-xl p-4 focus:ring-primary focus:border-primary outline-none text-ink-blue transition-all focus:shadow-lg"
                                placeholder="Briefly describe the scale of your project..."
                                rows={4}
                            ></textarea>
                        </div>
                        <motion.button
                            className="w-full bg-ink-blue text-white py-5 rounded-xl font-black uppercase tracking-widest hover:bg-primary transition-colors flex items-center justify-center gap-3"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Initialize Collaboration <span className="material-symbols-outlined">arrow_outward</span>
                        </motion.button>
                    </form>
                </motion.div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center py-10 border-t border-black/5 gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-ink-blue/30">            
                <p>© 2026 Robin Andrei Serrano — BUILT FOR PERFORMANCE</p>
                <div className="flex gap-8">
                    <a className="hover:text-primary transition-colors" href="#">LinkedIn</a>
                    <a className="hover:text-primary transition-colors" href="#">Github</a>
                    <a className="hover:text-primary transition-colors" href="#">Dribbble</a>
                </div>
            </div>
        </footer>
    );
}
