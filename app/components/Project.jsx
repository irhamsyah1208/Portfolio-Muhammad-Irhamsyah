"use client";
import { motion } from "framer-motion";

export default function Project() {
    const projects = [
        {
            title: "Invitation Website Design",
            category: "UI/UX Design",
            img: "aset/Invitatiton.png",
        },
        {
            title: "Travel Website Design",
            category: "UI/UX Design",
            img: "aset/Travel.png",
        },
        {
            title: "Company Profile Website Design",
            category: "UI/UX Design",
            img: "aset/Company.png",
        },
        {
            title: "Invitation Website Design 2",
            category: "UI/UX Design",
            img: "aset/Invitatiton2.png",
        },
        {
            title: "Music Website Design",
            category: "UI/UX Design",
            img: null,
        },
        {
            title: "Portfolio Bento Magic",
            category: "Development",
            img: null,
        },
    ];

    return (
        <section
            id="project"
            className="py-20 text-white"
        >
            <div className="max-w-6xl mx-auto px-6 text-center">
                {/* Heading */}
                <h3 className="text-sm tracking-widest text-purple-400 uppercase mb-3">
                    Portfolio
                </h3>
                <h2 className="text-3xl md:text-4xl font-bold mb-10">
                    Project that reflect my <br className="hidden md:block" /> expertise and
                    vision
                </h2>

                {/* Filter buttons */}
                <div className="flex justify-center gap-3 mb-12 flex-wrap">
                    {["All", "UI/UX Design", "Development", "Marketing"].map((item) => (
                        <button
                            key={item}
                            className="px-5 py-2 rounded-full bg-white/10 text-white hover:bg-purple-500 transition"
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Bento Grid dengan efek Magic Hover */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            whileHover={{
                                rotateX: 5,
                                rotateY: -5,
                                scale: 1.05,
                                boxShadow: "0 25px 50px rgba(128,0,255,0.2)",
                            }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="bg-white/10 rounded-2xl overflow-hidden shadow-lg cursor-pointer transform-gpu relative group"
                        >
                            {/* Lapisan cahaya */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl"></div>

                            {project.img ? (
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-52 object-cover"
                                />
                            ) : (
                                <div className="w-full h-52 bg-gray-300/10 flex items-center justify-center">
                                    <span className="text-gray-500 text-sm">
                                        Preview Coming Soon
                                    </span>
                                </div>
                            )}
                            <div className="p-5 text-left relative z-10">
                                <p className="text-sm text-purple-400">{project.category}</p>
                                <h3 className="text-lg font-semibold">{project.title}</h3>
                                <motion.button
                                    whileHover={{ scale: 1.2 }}
                                    className="mt-3 p-2 rounded-full bg-white/20 hover:bg-purple-500 transition"
                                >
                                    ➜
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
