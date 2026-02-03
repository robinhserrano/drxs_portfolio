import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, animate } from "motion/react";

const projects = [
    {
        title: "NeuralSynth V2",
        subtitle: "AI Audio Analysis Suite",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOKJMYTF5pkTpf2NsNWIumLGxVbwN2dqHQ1ols8fCxnwFlqkXPZSb16JQn8eQu6h4i3NeEW3O5aeMbX_klWxOUda2yr5-RqToAWfXvZDioMeUtgaiLYQ8UeTKdj_uXnBio4WUwoOgmztKzNyeiURMTRlqQymsc-HbpNwcT78UyhajQkVS_vwACrKlc5PrEbf9b-nQTIXPsiQKWe7y42_4E5_UqwAjSZttoPh9kfDrMAXSyK-2RgzGmTiV6NQJNFVpk5tziVuoeeYI",
        arch: [
            { icon: "api", text: "Laravel API", color: "text-orange-500" },
            { icon: "javascript", text: "Vue 3", color: "text-blue-500" }
        ],
        details: [
            "Dependency Graph: Tensor.js → WebAudio",
            "State Management: Pinia / Persisted",
            "Real-time: Socket.io Integration"
        ]
    },
    {
        title: "VaultStream",
        subtitle: "Fintech Real-time Tracker",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPkoH2GVCVedDFo9bwmb6YbB7yMgt93fteX4gYVfNJDLjr1mueBwhxuPGLmByGryEcTF_7JufZZ8LcLy6ao-_d8TFt_Y1ewCpL1syRUBuKvtNFxSmjtWKeWjtQ7XXG1L0o9XKbIF1EnBTQHOhazAVK3nebs86LD4TpHmbo5n9MRMErm3atBTWcbVEeSHiFuOW00iCvWpHpSnjpqNrZUs9iB5AijdgjfvT6wd2WpPH8sJOpDR-HHtM1UrgAetTsG4DoFBVCynupXUw",
        arch: [
            { icon: "flutter_dash", text: "Flutter App", color: "text-blue-500" },
            { icon: "bolt", text: "Redis Queue", color: "text-purple-500" }
        ],
        details: [
            "Architecture: Bloc Pattern Management",
            "E2E Encryption: RSA/AES Hybrid",
            "Gateway: Go-Microservices"
        ]
    },
    // Duplicating for marquee effect
    {
        title: "NeuralSynth V2",
        subtitle: "AI Audio Analysis Suite",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOKJMYTF5pkTpf2NsNWIumLGxVbwN2dqHQ1ols8fCxnwFlqkXPZSb16JQn8eQu6h4i3NeEW3O5aeMbX_klWxOUda2yr5-RqToAWfXvZDioMeUtgaiLYQ8UeTKdj_uXnBio4WUwoOgmztKzNyeiURMTRlqQymsc-HbpNwcT78UyhajQkVS_vwACrKlc5PrEbf9b-nQTIXPsiQKWe7y42_4E5_UqwAjSZttoPh9kfDrMAXSyK-2RgzGmTiV6NQJNFVpk5tziVuoeeYI",
        arch: [
            { icon: "api", text: "Laravel API", color: "text-orange-500" },
            { icon: "javascript", text: "Vue 3", color: "text-blue-500" }
        ],
        details: [
            "Dependency Graph: Tensor.js → WebAudio",
            "State Management: Pinia / Persisted",
            "Real-time: Socket.io Integration"
        ]
    },
];

export default function Projects() {
    const containerRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const xTranslation = useMotionValue(0);

    // Auto-scrolling effect
    useEffect(() => {
        let controls;

        const startAnimation = () => {
            controls = animate(xTranslation, -1600, {
                duration: 50,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
                onUpdate: (latest) => {
                    // Reset if needed for infinite loop illusion, but Motion handles loop fairly well
                }
            });
        };

        if (!isHovered) {
            startAnimation();
        } else {
            if (controls) controls.stop();
        }

        return () => {
            if (controls) controls.stop();
        };
    }, [isHovered]);


    return (
        <section id="projects" className="py-32 bg-white overflow-hidden">
            <div className="px-6 md:px-20 mb-16 max-w-[1400px] mx-auto flex justify-between items-end">
                <div>
                    <h2 className="text-5xl font-black tracking-tighter">Pet Projects.</h2>
                    <p className="text-ink-blue/40 mt-2">Deep-dives into system architecture.</p>
                </div>
                <div className="flex gap-2">
                    <button className="p-3 border border-black/5 rounded-full hover:bg-ink-blue hover:text-white transition-all cursor-pointer">
                        <span className="material-symbols-outlined text-lg">chevron_left</span>
                    </button>
                    <button className="p-3 border border-black/5 rounded-full hover:bg-ink-blue hover:text-white transition-all cursor-pointer">
                        <span className="material-symbols-outlined text-lg">chevron_right</span>
                    </button>
                </div>
            </div>

            <div
                className="overflow-x-clip"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <motion.div
                    className="flex gap-10 px-6 w-max"
                    style={{ x: xTranslation }}
                    drag="x"
                    dragConstraints={{ left: -1600, right: 0 }}
                >
                    {projects.map((project, i) => (
                        <div key={i} className="w-[800px] bg-off-white rounded-[2.5rem] border border-black/5 p-4 flex gap-6 group cursor-pointer hover:shadow-2xl transition-shadow duration-300">
                            <div className="w-1/2 aspect-[4/3] rounded-[2rem] overflow-hidden bg-ink-blue relative shadow-xl">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${project.image}')` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                    <div>
                                        <h4 className="text-2xl font-bold text-white">{project.title}</h4>
                                        <p className="text-white/70 text-sm">{project.subtitle}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="w-1/2 p-4 flex flex-col justify-center space-y-6">
                                <div className="space-y-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">System Architecture</span>
                                    <div className="p-4 rounded-xl bg-white border border-black/5 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className={`material-symbols-outlined ${project.arch[0].color}`}>{project.arch[0].icon}</span>
                                            <span className="text-sm font-bold font-mono">{project.arch[0].text}</span>
                                        </div>
                                        <span className="material-symbols-outlined text-xs text-ink-blue/20">sync_alt</span>
                                        <div className="flex items-center gap-3">
                                            <span className={`material-symbols-outlined ${project.arch[1].color}`}>{project.arch[1].icon}</span>
                                            <span className="text-sm font-bold font-mono">{project.arch[1].text}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {project.details.map((detail, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <div className="size-1.5 rounded-full bg-primary"></div>
                                            <span className="text-xs font-medium text-ink-blue/60">{detail}</span>
                                        </div>
                                    ))}
                                </div>

                                <button className="w-full py-3 bg-white border border-black/10 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-ink-blue hover:text-white transition-all">
                                    Expand Deep-Dive
                                </button>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
