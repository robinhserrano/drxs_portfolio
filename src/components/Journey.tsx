import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const milestones = [
    {
        year: "May 2024 — Present",
        title: "Senior Mobile Developer",
        company: "Australian Outsource Desk",
        quote: "Architected a Sales Commission ecosystem to automate complex financial breakdowns.",
        tech: ["Flutter", "Laravel", "Odoo"],
        points: [
            "Architected a Sales Commission ecosystem (Flutter + Laravel) to automate complex financial breakdowns.",
            "Led development of a customer retention app with smart reminders, directly impacting reorder rates.",
            "Optimized operations by building internal tools that sync with Odoo for automated carrier exports."
        ],
        color: "bg-primary"
    },
    {
        year: "Jan 2023 — Feb 2024",
        title: "Mid Mobile Developer",
        company: "Revdojo",
        quote: "Developed a modular, white-label LMS app using BLoC and Clean Architecture.",
        tech: ["Flutter", "BLoC", "Firebase"],
        points: [
            "Developed a modular, white-label LMS app for the automotive industry using BLoC and Clean Architecture.",
            "Automated the release lifecycle via Codemagic, significantly reducing manual deployment overhead.",
            "Implemented dynamic feature toggling via Firebase Remote Config for instant app updates."
        ],
        color: "bg-primary"
    },
    {
        year: "Oct 2021 — Dec 2022",
        title: "Mobile Developer",
        company: "Posbang Corporation",
        quote: "Managed the end-to-end publishing process for Project Management and HR mobile applications.",
        tech: ["Mobile Dev", "Optimization", "Scalability"],
        points: [
            "Managed the end-to-end publishing process for Project Management and HR mobile applications.",
            "Refactored legacy codebases to resolve performance bottlenecks and extend application scalability."
        ],
        color: "bg-gray-300"
    },
    {
        year: "Jul 2021 — Aug 2021",
        title: "Flutter Developer Trainee",
        company: "FFUF Manila",
        quote: "Completed intensive bootcamp focusing on OOP, Scrum, and DevOps best practices.",
        tech: ["Flutter", "OOP", "Scrum"],
        points: [
            "Completed intensive bootcamp focusing on OOP, Scrum, and DevOps best practices."
        ],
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
                    Four years of high-impact engineering—and counting.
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
