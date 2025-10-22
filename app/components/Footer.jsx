export default function Footer() {
    return (
        <div className="relative">
            {/* Cahaya Ungu Memancar ke Atas */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 translate-y-1/2 w-[1000px] h-[1000px]
                            bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.4)_0%,rgba(168,85,247,0.05)_40%,transparent_70%)]
                            blur-[120px] pointer-events-none z-0" />

            {/* Footer Asli */}
            <footer
                id="contact"
                className="relative text-white bg-[#0c0a17] bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.16)_100%)] 
                pt-20 pb-4 rounded-t-[60px] border-t border-white/10 backdrop-blur-md overflow-hidden z-10"
            >
                {/* CTA Content */}
                <div className="max-w-3xl mx-auto px-6 text-center mb-12">
                    <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-gray-200 text-sm px-4 py-1 rounded-full mb-6">
                        <span className="text-purple-400">✦</span>
                        Available For Opportunities
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-8">
                        Turning your ideas into
                        <br className="hidden md:block" />
                        beautiful, functional <br /> websites
                    </h2>
                    <a
                        href="#contact"
                        className="inline-block bg-white text-black font-semibold px-8 py-3 rounded-full hover:bg-purple-500 hover:text-white transition"
                    >
                        HIRE ME NOW
                    </a>
                </div>

                {/* Divider */}
                <div className="w-full border-t border-white/10 mt-24 mb-8" />

                {/* Footer Content */}
                <div className="max-w-6xl mx-auto px-6 w-full">
                    <div className="grid grid-cols-3 items-center">
                        {/* Left: Brand */}
                        <div className="flex items-center gap-2">
                            <span className="text-purple-500 text-2xlmd:text-3xl">✦</span>
                            <span className="font-semibold text-xl md:text-2xl">IRHAM</span>
                        </div>

                        {/* Middle: Social Icons */}
                        <div className="flex items-center justify-center gap-2 md:gap-6">
                            <a href="https://www.instagram.com/irhmcuy?igsh=MXRzMHR0bXk1OW5nOA==" target="_blank" rel="noopener noreferrer">
                                <img src="aset/instagram.png" alt="Instagram" className="w-8 h-8 md:w-12 md:h-12 hover:opacity-80 transition" />
                            </a>
                            <a href="https://www.linkedin.com/in/muhammad-irhamsyah-293665389/" target="_blank" rel="noopener noreferrer">
                                <img src="aset/Linkedin.png" alt="LinkedIn" className="w-8 h-8 md:w-12 md:h-12 hover:opacity-80 transition" />
                            </a>
                            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                                <img src="aset/whatsapp.png" alt="WhatsApp" className="w-8 h-8 md:w-12 md:h-12 hover:opacity-80 transition" />
                            </a>
                        </div>

                        {/* Right: Copyright */}
                        <div className="text-right">
                            <p className="text-xs md:text-sm text-gray-400">© 2025 Irham. All Rights Reserved.</p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
