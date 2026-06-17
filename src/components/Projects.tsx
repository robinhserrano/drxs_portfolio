import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const projectsData = [
    {
        id: "water-analytics",
        title: "Water Analytics Australia",
        isOngoing: false,
        type: "E-commerce Solutions & Product Platforms",
        icon: "water_drop",
        iconBg: "#E8F0FE",
        iconColor: "#1A73E8",
        role: "Full Stack Developer",
        roleDesc: "Developing an analytics platform for real-time water quality monitoring.",
        stack: ["Vue.js", "Python", "Django", "InfluxDB", "Docker", "Claude", "Antigravity", "n8n", "Cursor"],
        process: {
            objective: "To build a real-time water quality monitoring platform for e-commerce solutions.",
            challenges: "Handling high-frequency data streams and ensuring low-latency alerts.",
            solution: "Implemented an InfluxDB-based architecture with Dockerized microservices.",
            impact: "Reduced response time by 45% and improved data reliability."
        }
    },
    {
        id: "automotive-lms",
        title: "Automotive LMS",
        isOngoing: false,
        type: "Training & Sales Enablement",
        icon: "directions_car",
        iconBg: "#EBE9FE",
        iconColor: "#4725F4",
        role: "Full Stack Developer",
        roleDesc: "Led end-to-end development from planning to deployment.",
        stack: ["React", "Node.js", "PostgreSQL", "MongoDB", "AWS"],
        process: {
            objective: "To create a comprehensive learning management system for automotive sales training.",
            challenges: "Integrating with legacy dealership management systems and handling large video assets.",
            solution: "Built a scalable React frontend with a Node.js backend using AWS S3 for video streaming.",
            impact: "Increased sales team certification rates by 30% within the first quarter."
        }
    },
    {
        id: "project-management-saas",
        title: "Project Management SaaS",
        isOngoing: false,
        type: "Workflow & Operations Systems",
        icon: "folder",
        iconBg: "#E6F4EA",
        iconColor: "#1E8E3E",
        role: "Full Stack Developer",
        roleDesc: "Built scalable SaaS platform with multi-tenant architecture.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Vercel"],
        process: {
            objective: "To develop a multi-tenant project management platform for mid-sized agencies.",
            challenges: "Ensuring strict data isolation between tenants and building real-time collaboration features.",
            solution: "Leveraged Next.js API routes with Prisma for robust data isolation and integrated WebSockets.",
            impact: "Successfully onboarded 50+ agencies in the first month post-launch."
        }
    }
];

export default function Projects() {
    const [activeModal, setActiveModal] = useState<number | null>(null);

    return (
        <section id="projects" className="pt-8 pb-16 relative z-[100]">
            <div className="px-6 md:px-20 max-w-[1400px] mx-auto">
                <div className="flex flex-col items-center text-center gap-4 mb-20 relative z-10">
                    <motion.h2
                        className="text-5xl font-black tracking-tighter text-ink-blue"
                        initial={{ y: -20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Products I've Built.
                    </motion.h2>
                    <motion.p
                        className="text-ink-blue/50 text-lg max-w-2xl"
                        initial={{ y: -10, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Real-world applications driving business growth.
                    </motion.p>
                </div>
                
                <div className="flex flex-col gap-6">
                    {projectsData.map((project, idx) => (
                        <motion.div 
                            key={project.id}
                            className="bg-white p-8 rounded-[2rem] border border-black/5 flex flex-col lg:flex-row gap-8 lg:items-center hover:shadow-xl transition-all duration-300"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <div className="flex items-center gap-6 lg:w-1/4">
                                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: project.iconBg, color: project.iconColor }}>
                                    <span className="material-symbols-outlined text-3xl">{project.icon}</span>
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-ink-blue text-xl mb-1 flex items-center gap-2">
                                        {project.title}
                                        {project.isOngoing && (
                                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] uppercase font-bold rounded-full tracking-wider border border-green-200">Ongoing</span>
                                        )}
                                    </h4>
                                    <p className="text-ink-blue/50 text-sm font-medium leading-relaxed">{project.type}</p>
                                </div>
                            </div>

                            <div className="lg:w-1/4 flex flex-col gap-2">
                                <h5 className="text-primary text-xs font-bold uppercase tracking-widest">My Role</h5>
                                <p className="font-bold text-ink-blue text-sm">{project.role}</p>
                                <p className="text-ink-blue/60 text-sm leading-relaxed pr-4">{project.roleDesc}</p>
                            </div>

                            <div className="lg:w-1/4 flex flex-col gap-3">
                                <h5 className="text-primary text-xs font-bold uppercase tracking-widest">Tech Stack</h5>
                                <div className="flex flex-wrap gap-2">
                                    {project.stack.map(tech => (
                                        <span key={tech} className="px-3 py-1.5 bg-gray-50 border border-black/5 rounded-lg text-xs font-bold text-ink-blue/70">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:w-1/4 flex flex-col gap-3">
                                <button className="w-full py-3.5 bg-primary text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-electric-violet transition-colors">
                                    Go to Application <span className="material-symbols-outlined text-sm">open_in_new</span>
                                </button>
                                <button 
                                    onClick={() => setActiveModal(idx)}
                                    className="w-full py-3.5 bg-transparent border border-black/10 text-ink-blue rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-sm">person_search</span> View My Process
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {activeModal !== null && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div 
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setActiveModal(null)}
                        />
                        <motion.div 
                            className="relative bg-white rounded-[2rem] w-full max-w-6xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] mt-16"
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        >
                            <button 
                                onClick={() => setActiveModal(null)}
                                className="absolute top-6 right-6 text-ink-blue/50 hover:text-ink-blue bg-white shadow-sm border border-black/5 hover:bg-gray-50 rounded-full p-2 transition-all z-20"
                            >
                                <span className="material-symbols-outlined text-xl block">close</span>
                            </button>
                            
                            <div className="flex flex-col lg:flex-row overflow-hidden flex-1">
                                {/* Left Side - Content */}
                                <div className="w-full lg:w-3/5 p-8 md:p-10 overflow-y-auto">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: projectsData[activeModal].iconBg, color: projectsData[activeModal].iconColor }}>
                                            <span className="material-symbols-outlined text-2xl">{projectsData[activeModal].icon}</span>
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black text-ink-blue flex items-center gap-3">
                                                {projectsData[activeModal].title}
                                                {projectsData[activeModal].isOngoing && (
                                                    <span className="px-2.5 py-1 bg-green-100 text-green-700 text-[10px] uppercase font-bold rounded-full tracking-wider border border-green-200">Ongoing</span>
                                                )}
                                            </h3>
                                            <p className="text-ink-blue/50 text-sm font-medium">{projectsData[activeModal].type}</p>
                                        </div>
                                    </div>

                                    <div className="mb-10 pb-10 border-b border-black/5 flex flex-col gap-8">
                                        <div>
                                            <h5 className="text-primary text-xs font-bold uppercase tracking-widest mb-2">My Role</h5>
                                            <p className="font-bold text-ink-blue text-base">{projectsData[activeModal].role}</p>
                                        </div>
                                        <div>
                                            <h5 className="text-primary text-xs font-bold uppercase tracking-widest mb-3">Tech Stack</h5>
                                            <div className="flex flex-wrap gap-2">
                                                {projectsData[activeModal].stack.map(tech => (
                                                    <span key={tech} className="px-3 py-1.5 bg-gray-50 border border-black/5 rounded-md text-sm font-medium text-ink-blue/70">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 shrink-0 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[20px]">adjust</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-ink-blue mb-2 text-lg">Objective</h4>
                                                <p className="text-ink-blue/70 text-sm leading-relaxed">{projectsData[activeModal].process.objective}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 shrink-0 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[20px]">warning</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-ink-blue mb-2 text-lg">Challenges</h4>
                                                <p className="text-ink-blue/70 text-sm leading-relaxed">{projectsData[activeModal].process.challenges}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 shrink-0 rounded-xl bg-green-50 text-green-500 flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[20px]">settings</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-ink-blue mb-2 text-lg">Solution</h4>
                                                <p className="text-ink-blue/70 text-sm leading-relaxed">{projectsData[activeModal].process.solution}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[20px]">leaderboard</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-ink-blue mb-2 text-lg">Impact</h4>
                                                <p className="text-ink-blue/70 text-sm leading-relaxed">{projectsData[activeModal].process.impact}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Right Side - Image Showcase */}
                                <div className="w-full lg:w-2/5 bg-gray-50 border-t lg:border-t-0 lg:border-l border-black/5 p-6 lg:p-8 flex flex-col min-h-[200px] lg:min-h-[400px] lg:h-full overflow-y-auto shrink-0">
                                    <h5 className="text-primary text-xs font-bold uppercase tracking-widest mb-4">Process & Final UI</h5>
                                    <div className="flex-1 rounded-2xl border-2 border-dashed border-black/10 bg-white flex flex-col items-center justify-center text-ink-blue/30 gap-4 group hover:bg-gray-50/50 hover:border-black/20 transition-all cursor-pointer overflow-hidden relative min-h-[150px] lg:min-h-[300px]">
                                        <span className="material-symbols-outlined text-4xl lg:text-5xl group-hover:scale-110 transition-transform duration-300">image</span>
                                        <p className="font-medium text-xs lg:text-sm text-center px-4">Image Showcase Container<br/>(Ready for your UI screenshots!)</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-white p-6 md:px-10 md:py-6 flex flex-col sm:flex-row gap-4 border-t border-black/5 z-10">
                                <button className="flex-1 py-4 bg-primary text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-electric-violet transition-colors">
                                    Go to Application <span className="material-symbols-outlined text-sm">open_in_new</span>
                                </button>
                                <button 
                                    onClick={() => setActiveModal(null)}
                                    className="flex-1 py-4 bg-white border border-black/10 text-ink-blue rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-sm">arrow_back</span> Back to Projects
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
