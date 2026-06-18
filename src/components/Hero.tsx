import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, useState, useEffect } from "react";

export default function Hero() {
    const ref = useRef(null);
    const { scrollY } = useScroll();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Parallax effects
    const yHero = useTransform(scrollY, [0, 500], [0, 50]);
    const opacityHero = useTransform(scrollY, [0, 300], [1, 0]);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 10,
            },
        },
    };

    return (
        <section
            ref={ref}
            id="intro"
            className="min-h-screen flex flex-col items-center justify-center px-6 relative pt-40 pb-16 overflow-hidden"
        >
            <motion.div
                className="max-w-5xl text-center z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ y: isClient ? yHero : 0, opacity: isClient ? opacityHero : 1 }}
            >
                <motion.div variants={itemVariants} className="mb-6 mt-12">
                    <h2 className="text-sm font-extrabold tracking-[0.2em] uppercase text-primary">
                        Full Stack Developer
                    </h2>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.05] text-ink-blue mb-8"
                    variants={itemVariants}
                >
                    I build digital products<br className="hidden md:block" /> that <motion.span
                        className="text-primary relative inline-block"
                        whileHover={{ scale: 1.05, rotate: -2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        make an impact.
                        <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="transparent" strokeLinecap="round" />
                        </svg>
                    </motion.span>
                </motion.h1>

                <motion.div
                    className="max-w-4xl mx-auto space-y-10"
                    variants={itemVariants}
                >
                    <p className="text-xl md:text-2xl text-ink-blue/70 font-medium leading-relaxed">
                        From mobile apps to modern web experiences—creating reliable products for <span className="font-bold text-ink-blue">sales enablement, operations management,</span> and <span className="font-bold text-ink-blue">e-commerce.</span> Designed for <span className="font-bold text-ink-blue">performance, usability,</span> and <span className="font-bold text-ink-blue">scale</span>, with <span className="font-bold text-ink-blue">AI-assisted development</span> and <span className="font-bold text-ink-blue">workflow automation.</span>
                    </p>

                    <motion.div
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                        variants={itemVariants}
                    >
                        <motion.button
                            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 bg-ink-blue text-white rounded-xl font-bold flex items-center justify-center gap-2 w-full sm:w-auto"
                            whileHover={{ scale: 1.05, backgroundColor: "#4725F4" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View My Work <span className="material-symbols-outlined text-sm">arrow_downward</span>
                        </motion.button>
                        <motion.a
                            href="/Robin-Andrei-Serrano-2026-CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 border border-ink-blue/20 rounded-xl font-bold bg-transparent text-ink-blue flex items-center justify-center gap-2 w-full sm:w-auto"
                            whileHover={{ scale: 1.05, backgroundColor: "#FFFFFF", borderColor: "transparent" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View Resume <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Stats/Badges Row */}
                <motion.div
                    className="flex flex-col lg:flex-row gap-8 lg:gap-6 mt-16 md:mt-24 border-t border-ink-blue/10 pt-10 w-full max-w-7xl mx-auto"
                    variants={itemVariants}
                >
                    <div className="flex items-center gap-4 text-left justify-start lg:justify-center lg:pr-6 flex-1">
                        <div className="w-12 h-12 rounded-xl bg-electric-violet/10 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">event</span>
                        </div>
                        <div className="whitespace-nowrap">
                            <h3 className="font-bold text-ink-blue text-sm md:text-base">4+</h3>
                            <p className="text-xs md:text-sm text-ink-blue/70">Years Experience</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-left justify-start lg:justify-center lg:border-l border-ink-blue/10 lg:pl-6 lg:pr-6 flex-1">
                        <div className="w-12 h-12 rounded-xl bg-electric-violet/10 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">code_blocks</span>
                        </div>
                        <div className="whitespace-nowrap">
                            <h3 className="font-bold text-ink-blue text-sm md:text-base">Full Stack</h3>
                            <p className="text-xs md:text-sm text-ink-blue/70">Developer</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-left justify-start lg:justify-center lg:border-l border-ink-blue/10 lg:pl-6 lg:pr-6 flex-1">
                        <div className="w-12 h-12 rounded-xl bg-electric-violet/10 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">bolt</span>
                        </div>
                        <div className="whitespace-nowrap">
                            <h3 className="font-bold text-ink-blue text-sm md:text-base">Lead Developer</h3>
                            <p className="text-xs md:text-sm text-ink-blue/70">Sole Engineer</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-left justify-start lg:justify-center lg:border-l border-ink-blue/10 lg:pl-6 flex-1">
                        <div className="w-12 h-12 rounded-xl bg-electric-violet/10 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined">rocket_launch</span>
                        </div>
                        <div className="whitespace-nowrap">
                            <h3 className="font-bold text-ink-blue text-sm md:text-base">AI & Automation</h3>
                            <p className="text-xs md:text-sm text-ink-blue/70">Builder</p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Vibrant Background Animation Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
                {/* Animated subtle grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_20%,#000_60%,transparent_100%)]"></div>

                {/* Moving Vibrant Gradient Blobs */}
                <motion.div
                    className="absolute top-0 left-0 w-[40vw] h-[40vw] bg-electric-violet/10 rounded-full blur-[120px] mix-blend-multiply"
                    animate={{ x: [0, 100, -50, 0], y: [0, 50, 100, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute top-[20%] right-0 w-[40vw] h-[40vw] bg-blue-500/10 rounded-full blur-[120px] mix-blend-multiply"
                    animate={{ x: [0, -100, 50, 0], y: [0, 100, -50, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Pronounced Water Ripples */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center pointer-events-none">
                    {[0, 3, 6, 9].map((delay) => (
                        <motion.div
                            key={delay}
                            className="absolute w-[4rem] h-[4rem] rounded-full border border-electric-violet/30"
                            style={{
                                boxShadow: "0 0 60px 10px rgba(71, 37, 244, 0.15), inset 0 0 40px 10px rgba(71, 37, 244, 0.1)"
                            }}
                            animate={{ scale: [1, 30], opacity: [0.6, 0] }}
                            transition={{ duration: 12, repeat: Infinity, ease: "linear", delay }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
