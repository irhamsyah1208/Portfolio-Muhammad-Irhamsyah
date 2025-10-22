'use client';
import { useState } from "react";

export default function Service() {
  const services = [
    {
      icon: "aset/Stack.png",
      title: "UI/UX Design",
      desc: "Building professional, user-friendly designs that support functionality and boost user engagement."
    },
    {
      icon: "aset/Gear.png",
      title: "Back-End Development",
      desc: "Developing secure and scalable server-side applications with databases."
    },
    {
      icon: "aset/Monitor.png",
      title: "Front-End Development",
      desc: "Building responsive, interactive, and modern user interfaces using HTML, CSS, and JavaScript framework."
    },
    {
      icon: "aset/script.png",
      title: "Scripting",
      desc: "Writing clean, efficient, and maintainable code to build responsive web applications."
    },
    {
      icon: "aset/Ide.png",
      title: "Problem-Solving",
      desc: "Combining design and development skills to deliver solutions that are functional and visually appealing."
    },
    {
      icon: "aset/Folder.png",
      title: "Optimization",
      desc: "Ensuring applications run smoothly through debugging, performance tuning, and usability testing."
    },
  ];

  return (
    <section id="service" className="py-20 text-white text-center relative overflow-hidden">
      <h3 className="text-purple-400 font-semibold mb-2 tracking-wide">
        SERVICE
      </h3>
      <h2 className="text-3xl font-bold mb-12">
        My Specialties
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {services.map((service, index) => (
          <GlowCard key={index} icon={service.icon} title={service.title} desc={service.desc} />
        ))}
      </div>
    </section>
  );
}

function GlowCard({ icon, title, desc }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
  };

  return (
    <div
      className="relative group bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 transition-all duration-300 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Cahaya mengikuti cursor */}
      <div
        className={`absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(168,85,247,0.25), transparent 60%)`,
        }}
      />

      <div className="relative z-10 text-left">
        <img src={icon} alt={title} className="w-10 h-10 mb-3" />
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-300">{desc}</p>
      </div>
    </div>
  );
}
