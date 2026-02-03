import { motion } from "motion/react";

const stacks = [
    { icon: "flutter_dash", name: "Flutter", role: "Cross-Platform", color: "text-blue-500" },
    { icon: "token", name: "Vue.js", role: "Frontend Arch", color: "text-green-500" },
    { icon: "dns", name: "Laravel", role: "Core Systems", color: "text-orange-500" },
    { icon: "smartphone", name: "Expo / React Native", role: "Mobile App Default", color: "text-blue-500" },
    { icon: "layers", name: "Next.js", role: "React Framework", color: "text-gray-800" },
    { icon: "database", name: "PostgreSQL", role: "Persistence", color: "text-blue-400" },
    { icon: "deployed_code", name: "Docker", role: "Deployment", color: "text-indigo-400" },
    { icon: "cloud", name: "AWS", role: "Cloud Infrastructure", color: "text-orange-400" },
];

export default function Ecosystem() {
    return (
        <section id="ecosystem" className="py-32 px-6 md:px-20 max-w-[1400px] mx-auto relative overflow-hidden">

            {/* Circuit lines background - animated SVG */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" preserveAspectRatio="none">
                <motion.path
                    d="M0,50 Q150,50 150,200 T300,350"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.path
                    d="M600,0 L600,400"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                />
            </svg>

            <div className="flex flex-col md:flex-row items-baseline gap-4 mb-20 relative z-10">
                <motion.h2
                    className="text-5xl font-black tracking-tighter"
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Technical Ecosystem.
                </motion.h2>
                <motion.p
                    className="text-ink-blue/50 text-lg"
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Orchestrated solutions for modern scale.
                </motion.p>
            </div>

            <div className="relative grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 z-10">
                {stacks.map((stack, i) => (
                    <motion.div
                        key={stack.name}
                        className={`group bg-white p-8 rounded-2xl border border-black/5 hover:border-primary/30 transition-colors ${i % 2 !== 0 ? 'lg:mt-12' : ''}`}
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                    >
                        <span className={`material-symbols-outlined text-4xl mb-4 block group-hover:scale-110 transition-transform duration-300 ${stack.color}`}>
                            {stack.icon}
                        </span>
                        <h3 className="font-bold text-lg">{stack.name}</h3>
                        <p className="text-xs uppercase tracking-widest text-ink-blue/40 mt-1">{stack.role}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
