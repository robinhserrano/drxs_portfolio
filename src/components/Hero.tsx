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
    const yBackend = useTransform(scrollY, [0, 500], [0, 150]);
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
            className="min-h-screen flex flex-col items-center justify-center px-6 relative pt-20 overflow-hidden"
        >
            <motion.div
                className="max-w-5xl text-center z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ y: isClient ? yHero : 0, opacity: isClient ? opacityHero : 1 }}
            >
                <motion.h1
                    className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-[1.05] text-ink-blue mb-10"
                    variants={itemVariants}
                >
                    Architecting digital experiences with <motion.span
                        className="text-primary italic inline-block"
                        whileHover={{ scale: 1.05, rotate: -2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >precision</motion.span> and <motion.span
                        className="text-primary inline-block"
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >scale.</motion.span>
                </motion.h1>

                <motion.div
                    className="max-w-2xl mx-auto space-y-8"
                    variants={itemVariants}
                >
                    <p className="text-xl md:text-2xl text-ink-blue/70 font-light leading-relaxed">
                        Senior Full-Stack Engineer specializing in <span className="font-semibold text-ink-blue underline decoration-primary decoration-2 underline-offset-4">Flutter</span>, <span className="font-semibold text-ink-blue underline decoration-primary decoration-2 underline-offset-4">Vue</span>, and <span className="font-semibold text-ink-blue underline decoration-primary decoration-2 underline-offset-4">Laravel</span>. I build high-performance applications where engineering meets motion.
                    </p>

                    <motion.div
                        className="flex items-center justify-center gap-6 pt-8"
                        variants={itemVariants}
                    >
                        <motion.button
                            className="px-8 py-4 bg-ink-blue text-white rounded-xl font-bold flex items-center gap-2"
                            whileHover={{ scale: 1.05, backgroundColor: "#4725F4" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View Projects <span className="material-symbols-outlined">south</span>
                        </motion.button>
                        <motion.button
                            className="px-8 py-4 border border-ink-blue/20 rounded-xl font-bold bg-transparent"
                            whileHover={{ scale: 1.05, backgroundColor: "#FFFFFF", borderColor: "transparent" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Technical Bio
                        </motion.button>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Background Decor Elements */}
            <motion.div
                className="absolute top-1/4 left-10 w-64 h-64 bg-electric-violet/5 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                    x: [0, 50, 0]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.6, 0.3],
                    y: [0, -50, 0]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating Scroll Indicator */}
            <motion.div
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ opacity: isClient ? opacityHero : 1 }}
            >
                <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Scroll to Explore</span>
                <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent"></div>
            </motion.div>
        </section>
    );
}
