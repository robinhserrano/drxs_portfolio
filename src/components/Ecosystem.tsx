import { motion } from "motion/react";

const categories = [
    {
        title: "MOBILE",
        skills: [
            { icon: "flutter_dash", name: "Flutter", role: "Cross-Platform", color: "text-blue-500" },
            { icon: "smartphone", name: "React Native", role: "Mobile App Default", color: "text-blue-500" }
        ]
    },
    {
        title: "WEB",
        skills: [
            { icon: "token", name: "Vue.js", role: "Frontend Arch", color: "text-green-500" },
            { icon: "layers", name: "Next.js", role: "React Framework", color: "text-gray-800" }
        ]
    },
    {
        title: "BACKEND",
        skills: [
            { icon: "dns", name: "Laravel", role: "Core Systems", color: "text-orange-500" }
        ]
    },
    {
        title: "DATA",
        skills: [
            { icon: "database", name: "PostgreSQL", role: "Persistence", color: "text-blue-400" }
        ]
    },
    {
        title: "DEVOPS",
        skills: [
            { icon: "deployed_code", name: "Docker", role: "Deployment", color: "text-indigo-400" },
            { icon: "cloud", name: "AWS", role: "Cloud Infrastructure", color: "text-orange-400" }
        ]
    },
    {
        title: "AI & AUTOMATION",
        skills: [
            { icon: "smart_toy", name: "Claude", role: "AI Model", color: "text-purple-500" },
            { icon: "rocket_launch", name: "Antigravity", role: "Agentic Assistant", color: "text-orange-500" },
            { icon: "account_tree", name: "n8n", role: "Workflow", color: "text-red-500" },
            { icon: "terminal", name: "Cursor", role: "AI IDE", color: "text-blue-500" }
        ]
    }
];

export default function Ecosystem() {
    return (
        <section id="ecosystem" className="pt-16 pb-32 px-6 md:px-20 max-w-[1400px] mx-auto relative overflow-hidden">

            {/* Unique Orbital Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.15]">
                <motion.div 
                    className="absolute w-[600px] h-[600px] rounded-full border border-dashed border-primary/40"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                    className="absolute w-[1000px] h-[1000px] rounded-full border-2 border-electric-violet/10"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                    className="absolute w-[1400px] h-[1400px] rounded-full border border-dashed border-blue-500/30"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
                />
            </div>

            <div className="flex flex-col items-center text-center gap-4 mb-20 relative z-10">
                <motion.h2
                    className="text-5xl font-black tracking-tighter"
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Technical Ecosystem.
                </motion.h2>
                <motion.p
                    className="text-ink-blue/50 text-lg"
                    initial={{ y: -10, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Orchestrated solutions for modern scale.
                </motion.p>
            </div>

            <div className="relative flex flex-wrap justify-center gap-x-12 gap-y-16 z-10 max-w-6xl mx-auto">
                {categories.map((category, idx) => (
                    <div key={category.title} className="flex flex-col">
                        <h3 className="text-sm font-bold tracking-widest uppercase text-ink-blue/50 mb-6 border-b border-black/5 pb-2 text-center sm:text-left">
                            {category.title}
                        </h3>
                        <div className="flex flex-col sm:flex-row gap-4">
                            {category.skills.map((stack, i) => (
                                <motion.div
                                    key={stack.name}
                                    className="w-full sm:w-[220px] group bg-white p-6 rounded-2xl border border-black/5 hover:border-primary/30 transition-colors"
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.4, delay: i * 0.1 }}
                                    whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                                >
                                    <span className={`material-symbols-outlined text-4xl mb-4 block group-hover:scale-110 transition-transform duration-300 ${stack.color}`}>
                                        {stack.icon}
                                    </span>
                                    <h4 className="font-bold text-base">{stack.name}</h4>
                                    <p className="text-xs uppercase tracking-widest text-ink-blue/40 mt-1">{stack.role}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
