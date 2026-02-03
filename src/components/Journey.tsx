import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const milestones = [
    {
        year: "2021 — Present",
        title: "Lead Systems Architect",
        company: "Enterprise Core Dev",
        quote: "Revolutionizing the legacy pipeline through modularization and motion.",
        tech: ["Vue 3", "Laravel", "Docker"],
        points: ["Led migration of 14-engineer team to micro-frontends.", "Maintained 99.9% uptime for 2M+ daily request API."],
        color: "bg-primary"
    },
    {
        year: "2018 — 2021",
        title: "Senior Full-Stack Engineer",
        company: "FinTech Innovations",
        quote: "Bridging the gap between high-security backend and fluid mobile UX.",
        tech: ["Flutter", "Redis", "WebSockets"],
        points: ["Developed cross-platform banking app with biometric auth.", "Implemented real-time ledger sync orchestration."],
        color: "bg-primary" // Using primary for consistency, or could vary
    },
    {
        year: "2015 — 2018",
        title: "Full Stack Developer",
        company: "StartupHub",
        quote: "Scaling product lifecycle from zero to deployment.",
        tech: ["PHP", "MySQL", "jQuery"],
        points: ["Built MVP for SaaS platform handling 50k users.", "Architected first-gen cloud deployment strategy."],
        color: "bg-gray-300"
    },
];

export default function Journey() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={containerRef} id="journey" className="py-32 px-6 md:px-20 max-w-6xl mx-auto relative">
            <div className="mb-24 text-center">
                <motion.h2
                    className="text-5xl font-black mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    Professional Journey
                </motion.h2>
                <motion.p
                    className="text-ink-blue/50 text-lg"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    A decade of architecting scalable systems.
                </motion.p>
            </div>

            <div className="relative">
                {/* Central Line Background */}
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-black/5 -translate-x-1/2 hidden md:block" />

                {/* Animated Fill Line */}
                <motion.div
                    className="absolute left-1/2 top-0 w-1 bg-gradient-to-b from-electric-violet to-primary shadow-[0_0_15px_rgba(71,37,244,0.4)] -translate-x-1/2 hidden md:block origin-top z-0"
                    style={{ height: lineHeight }}
                />

                <div className="space-y-32">
                    {milestones.map((milestone, i) => (
                        <Milestone key={i} data={milestone} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function Milestone({ data, index }: { data: any, index: number }) {
    return (
        <motion.div
            className={`relative flex flex-col md:flex-row items-center justify-center group ${index === 2 ? 'opacity-60 hover:opacity-100 transition-opacity' : ''}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
        >
            {/* Center Node */}
            <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden md:block">
                <motion.div
                    className={`size-4 ${data.color} rounded-full border-4 border-[var(--color-background)] shadow-lg`}
                    whileInView={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {/* Pulse Effect for first item */}
                    {index === 0 && (
                        <span className="absolute -inset-1 rounded-full bg-primary opacity-75 animate-ping" />
                    )}
                </motion.div>
            </div>

            {/* Left / Top Text */}
            <div className="w-full md:w-1/2 md:pr-16 md:text-right mb-8 md:mb-0">
                <span className="text-sm font-black text-primary tracking-widest uppercase mb-2 block">{data.year}</span>
                <h3 className="text-3xl font-extrabold text-ink-blue mb-2">{data.title}</h3>
                <p className="text-lg font-bold text-ink-blue/40 uppercase tracking-tighter">{data.company}</p>
            </div>

            {/* Right / Bottom Card */}
            <div className="w-full md:w-1/2 md:pl-16">
                <motion.div
                    className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm hover:shadow-xl transition-shadow duration-500"
                    whileHover={{ y: -5 }}
                >
                    <p className="text-lg leading-relaxed text-ink-blue/80 italic mb-6">"{data.quote}"</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                        {data.tech.map((t: string) => (
                            <span key={t} className="px-3 py-1 bg-gray-50 text-gray-600 text-[10px] font-bold uppercase rounded-md border border-gray-100">{t}</span>
                        ))}
                    </div>
                    <ul className="space-y-3 text-sm text-ink-blue/60 font-medium">
                        {data.points.map((p: string, idx: number) => (
                            <li key={idx} className="flex gap-2">
                                <span className="material-symbols-outlined text-primary text-xs mt-0.5">check_circle</span>
                                {p}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </motion.div>
    );
}
