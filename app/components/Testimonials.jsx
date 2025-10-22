'use client'
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
    [
        {
            name: "Sarah",
            role: "Small Business Owner",
            image: "https://i.pravatar.cc/100?img=1",
            text: "Working with Irham was a smooth experience. He built our web application with clean code and a responsive design that worked perfectly on all devices. Highly recommended!",
        },
        {
            name: "Daniel",
            role: "Startup Founder",
            image: "https://i.pravatar.cc/100?img=2",
            text: "Irham not only delivered a functional website but also gave valuable input on UX improvements. His problem-solving skills and dedication really stood out.",
        },
    ],
    [
        {
            name: "Alicia",
            role: "Product Manager",
            image: "https://i.pravatar.cc/100?img=3",
            text: "Irham transformed our ideas into a working platform ahead of schedule. His creativity and communication made collaboration seamless.",
        },
        {
            name: "Kevin",
            role: "Freelancer",
            image: "https://i.pravatar.cc/100?img=4",
            text: "Excellent attention to detail! The codebase was clean, and performance optimization was impressive.",
        },
    ],
    [
        {
            name: "Mila",
            role: "Marketing Specialist",
            image: "https://i.pravatar.cc/100?img=5",
            text: "Very professional and reliable. Irham made the whole process efficient and enjoyable. Would definitely work together again.",
        },
        {
            name: "Tom",
            role: "Business Owner",
            image: "https://i.pravatar.cc/100?img=6",
            text: "The result exceeded our expectations — responsive, fast, and beautifully designed. Great job!",
        },
    ],
];

export default function Testimonials() {
    const [index, setIndex] = useState(0);

    // Auto-slide setiap 5 detik
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className=" text-white py-20 flex flex-col items-center overflow-hidden">
            {/* HEADER */}
            <div className="text-center mb-12">
                <p className="text-purple-400 font-semibold tracking-widest uppercase">Testimonials</p>
                <h2 className="text-4xl font-bold mt-2">What client say</h2>
            </div>

            {/* SLIDER */}
            <div className="relative w-full max-w-6xl overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        className="grid md:grid-cols-2 gap-6 px-6 cursor-grab active:cursor-grabbing"
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -100, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 80, damping: 25 }}
                    >
                        {testimonials[index].map((t, i) => (
                            <div
                                key={i}
                                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-lg flex flex-col justify-between min-h-[260px]"
                            >
                                <p className="text-gray-200 mb-6 leading-relaxed">{t.text}</p>
                                <div className="flex items-center gap-4">
                                    <img
                                        src={t.image}
                                        alt={t.name}
                                        className="w-12 h-12 rounded-full border-2 border-purple-400"
                                    />
                                    <div>
                                        <h4 className="font-bold text-white">{t.name}</h4>
                                        <p className="text-sm text-gray-400">{t.role}</p>
                                    </div>
                                </div>
                                <span className="absolute bottom-6 right-8 text-purple-400 text-2xl">”</span>
                            </div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* DOTS */}
            <div className="flex mt-10 gap-3">
                {testimonials.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-3 h-3 rounded-full transition-all ${i === index ? "bg-white scale-125" : "bg-gray-600"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}
