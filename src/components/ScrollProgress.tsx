import { useRef, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const percentage = useTransform(scrollYProgress, [0, 1], [0, 100]);

    // Custom hook or manual subscription to update text
    const percentRef = useRef(null);

    useEffect(() => {
        return percentage.on("change", (latest) => {
            if (percentRef.current) {
                percentRef.current.textContent = `${Math.round(latest)}%`;
            }
        });
    }, [percentage]);

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
                style={{ scaleX }}
            />

            <div className="fixed bottom-10 right-10 z-50 hidden lg:block">
                <motion.div
                    className="bg-white/80 backdrop-blur-xl border border-black/5 p-5 rounded-2xl flex items-center gap-5 shadow-2xl"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                >
                    <div className="relative size-14">
                        <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                            <circle className="stroke-black/5" cx="18" cy="18" fill="none" r="16" strokeWidth="3"></circle>
                            <motion.circle
                                className="stroke-primary"
                                cx="18"
                                cy="18"
                                fill="none"
                                r="16"
                                strokeWidth="3"
                                strokeLinecap="round"
                                style={{ pathLength: scrollYProgress }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-primary">
                            <span ref={percentRef}>0%</span>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-[9px] font-black text-ink-blue/30 uppercase tracking-[0.2em]">Architecture Review</div>
                        <div className="text-xs font-bold text-ink-blue">System Deep-Dive</div>
                    </div>
                </motion.div>
            </div>
        </>
    );
}
