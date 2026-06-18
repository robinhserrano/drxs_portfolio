import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import revdojoLogo from "../images/revdojo_logo.png";
import wittyLogo from "../images/witty_logo.png";
import waaLogo from "../images/waa_logo.png";

import revdojoScreenshot1 from "../images/revdojo_screenshot1.png";
import revdojoScreenshot2 from "../images/revdojo_screenshot2.png";
import revdojoScreenshot3 from "../images/revdojo_screenshot3.png";

import wittyScreenshot1 from "../images/witty_screenshot1.png";
import wittyScreenshot2 from "../images/witty_screenshot2.png";
import wittyScreenshot3 from "../images/witty_screenshot3.png";

import waaScreenshot1 from "../images/waa_screenshot1.jpg";
import waaScreenshot2 from "../images/waa_screenshot2.jpg";
import waaScreenshot3 from "../images/waa_screenshot3.jpg";

const projectsData = [
    {
        id: "automotive-lms",
        title: "Automotive LMS",
        isOngoing: false,
        type: "Training & Sales Enablement",
        icon: revdojoLogo,
        iconBg: "#EBE9FE",
        iconColor: "#4725F4",
        role: "Mid Mobile Developer",
        roleDesc: "Spearheaded end-to-end mobile development, architecting high-performance Flutter applications to facilitate seamless enterprise sales training.",
        stack: ["Laravel", "Vue.js", "TypeScript", "Tailwind CSS", "Flutter", "Codemagic", "RevenueCat", "Firebase"],
        screenshots: [revdojoScreenshot1, revdojoScreenshot2, revdojoScreenshot3],
        link: "https://apps.apple.com/us/app/revdojo/id1667165195",
        process: {
            objective: "To deliver a seamless, high-performance mobile learning experience that empowers automotive sales teams to train on the go.",
            challenges: "Handling complex subscription models, streaming large video assets reliably, and ensuring cross-platform feature parity without sacrificing performance.",
            solution: "Developed a robust cross-platform mobile app using Flutter, integrated RevenueCat for flexible subscription management, and utilized Firebase for real-time data sync, all backed by a scalable Laravel and Vue.js administrative dashboard.",
            impact: "Achieved a smooth, native-like mobile experience resulting in higher user retention and streamlined continuous learning for dealership sales staff."
        }
    },
    {
        id: "project-management-saas",
        title: "Project Management SaaS",
        isOngoing: false,
        type: "Workflow & Operations Systems",
        icon: wittyLogo,
        iconBg: "#E6F4EA",
        iconColor: "#1E8E3E",
        role: "Mobile Developer",
        roleDesc: "Architected and developed the mobile front-end for a multi-tenant SaaS platform, ensuring high-availability performance and a streamlined, user-centric mobile experience.",
        stack: ["Laravel", "Vue.js", "TypeScript", "Tailwind CSS", "Flutter", "Codemagic"],
        screenshots: [wittyScreenshot1, wittyScreenshot2, wittyScreenshot3],
        link: "https://play.google.com/store/apps/details?id=com.witty.witty_mobile_v3&hl=en&pli=1",
        process: {
            objective: "To build an intuitive and responsive mobile extension of a multi-tenant project management platform for modern agencies.",
            challenges: "Translating complex desktop workflows—like task delegation, real-time updates, and resource tracking—into a streamlined, user-friendly mobile interface.",
            solution: "Engineered the mobile application using Flutter for cross-platform efficiency, automated the CI/CD pipeline with Codemagic for rapid iteration, and seamlessly integrated with the platform's core Laravel backend APIs.",
            impact: "Enabled teams to manage workflows remotely with zero friction, significantly boosting daily active mobile usage and accelerating task resolution times."
        }
    },
    {
        id: "water-analytics",
        title: "Water Analytics Australia",
        isOngoing: false,
        type: "E-commerce Solutions & Product Platforms",
        icon: waaLogo,
        iconBg: "#E8F0FE",
        iconColor: "#1A73E8",
        role: "Full Stack Developer",
        roleDesc: "Full-stack lead; architected and developed the unified web and mobile platform, integrating Odoo-sourced data into a custom Laravel ecosystem for streamlined filter management.",
        stack: ["Laravel", "Vue", "Inertia.js", "Flutter", "n8n", "Supabase", "AWS", "Docker", "Antigravity", "Cursor", "Odoo"],
        screenshots: [waaScreenshot1, waaScreenshot2, waaScreenshot3],
        link: "https://apps.apple.com/au/app/water-analytics-australia/id6745804914",
        process: {
            objective: "To architect a unified web and mobile platform that streamlines filter management by deeply integrating existing business data.",
            challenges: "Reliably synchronizing complex data structures from Odoo into a custom ecosystem while maintaining a seamless, high-performance experience across both web and mobile interfaces.",
            solution: "Developed a robust Laravel backend to ingest and manage Odoo-sourced data, paired with a Vue.js/Inertia web portal and a cross-platform Flutter app. Utilized n8n for workflow automation and Supabase for rapid data infrastructure.",
            impact: "Successfully centralized filter management, delivering a unified platform that bridged existing Odoo business data with modern, user-friendly interfaces."
        }
    }
];

export default function Projects() {
    const [activeModal, setActiveModal] = useState<number | null>(null);
    const [currentImageIdx, setCurrentImageIdx] = useState(0);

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
                                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden bg-white shadow-sm border border-black/5 p-2">
                                    <img src={project.icon.src} alt={project.title} className="w-full h-full object-contain" />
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
                                {project.link ? (
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="w-full py-3.5 bg-primary text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-electric-violet transition-colors">
                                        Go to Application <span className="material-symbols-outlined text-sm">open_in_new</span>
                                    </a>
                                ) : (
                                    <button className="w-full py-3.5 bg-primary text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-electric-violet transition-colors">
                                        Go to Application <span className="material-symbols-outlined text-sm">open_in_new</span>
                                    </button>
                                )}
                                <button
                                    onClick={() => {
                                        setActiveModal(idx);
                                        setCurrentImageIdx(0);
                                    }}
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
                                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden bg-white shadow-sm border border-black/5 p-1.5">
                                            <img src={projectsData[activeModal].icon.src} alt={projectsData[activeModal].title} className="w-full h-full object-contain" />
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
                                <div className="w-full lg:w-2/5 bg-gray-50 border-t lg:border-t-0 lg:border-l border-black/5 p-6 lg:p-8 flex flex-col min-h-[300px] lg:min-h-[400px] lg:h-full shrink-0">
                                    <h5 className="text-primary text-xs font-bold uppercase tracking-widest mb-4">Process & Final UI</h5>
                                    <div className="flex-1 relative flex items-center justify-center bg-white rounded-2xl border border-black/10 overflow-hidden shadow-sm">
                                        {projectsData[activeModal].screenshots && projectsData[activeModal].screenshots.length > 0 ? (
                                            <>
                                                <AnimatePresence mode="wait">
                                                    <motion.img
                                                        key={currentImageIdx}
                                                        src={typeof projectsData[activeModal].screenshots[currentImageIdx] === 'string'
                                                            ? projectsData[activeModal].screenshots[currentImageIdx]
                                                            : (projectsData[activeModal].screenshots[currentImageIdx] as any).src}
                                                        alt={`${projectsData[activeModal].title} UI ${currentImageIdx + 1}`}
                                                        className="w-full h-full object-cover"
                                                        initial={{ opacity: 0, scale: 0.95 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        exit={{ opacity: 0, scale: 0.95 }}
                                                        transition={{ duration: 0.2 }}
                                                    />
                                                </AnimatePresence>

                                                {/* Navigation Controls */}
                                                {projectsData[activeModal].screenshots.length > 1 && (
                                                    <>
                                                        <button
                                                            onClick={() => setCurrentImageIdx(prev => prev === 0 ? projectsData[activeModal].screenshots!.length - 1 : prev - 1)}
                                                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-ink-blue shadow-md hover:bg-white hover:scale-105 transition-all border border-black/10 z-10"
                                                        >
                                                            <span className="material-symbols-outlined text-xl">chevron_left</span>
                                                        </button>
                                                        <button
                                                            onClick={() => setCurrentImageIdx(prev => prev === projectsData[activeModal].screenshots!.length - 1 ? 0 : prev + 1)}
                                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-ink-blue shadow-md hover:bg-white hover:scale-105 transition-all border border-black/10 z-10"
                                                        >
                                                            <span className="material-symbols-outlined text-xl">chevron_right</span>
                                                        </button>

                                                        {/* Dots */}
                                                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-white/60 backdrop-blur-md rounded-full shadow-sm border border-black/5 z-10">
                                                            {projectsData[activeModal].screenshots.map((_, idx) => (
                                                                <button
                                                                    key={idx}
                                                                    onClick={() => setCurrentImageIdx(idx)}
                                                                    className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIdx ? 'bg-primary w-5' : 'bg-ink-blue/30 hover:bg-ink-blue/50'}`}
                                                                />
                                                            ))}
                                                        </div>
                                                    </>
                                                )}
                                            </>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center text-ink-blue/30 gap-4">
                                                <span className="material-symbols-outlined text-4xl lg:text-5xl">image</span>
                                                <p className="font-medium text-xs lg:text-sm text-center px-4">No screenshots available</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 md:px-10 md:py-6 flex flex-col sm:flex-row gap-4 border-t border-black/5 z-10">
                                {projectsData[activeModal].link ? (
                                    <a href={projectsData[activeModal].link} target="_blank" rel="noopener noreferrer" className="flex-1 py-4 bg-primary text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-electric-violet transition-colors">
                                        Go to Application <span className="material-symbols-outlined text-sm">open_in_new</span>
                                    </a>
                                ) : (
                                    <button className="flex-1 py-4 bg-primary text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-electric-violet transition-colors">
                                        Go to Application <span className="material-symbols-outlined text-sm">open_in_new</span>
                                    </button>
                                )}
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
