export default function Hero() {
    return (
        <section
            id="home"
            className="flex flex-col md:flex-row items-center justify-between pt-20 md:pt-12 px-10 md:px-20 min-h-[80vh]"
        >
            <div className="max-w-xl">
                <span className="inline-block bg-white/10 backdrop-blur-md px-4 py-1 mb-4 text-sm border border-white rounded-full text-white">
                    <span className="text-purple-400 mr-1">✦</span>Available For Opportunities
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                    Hey, I’m Irham, <br /> Full Stack Developer, <br /> Based in Indonesia.
                </h1>
                <p className="text-[#D0CFD3] mb-6">
                    Transforming concepts into interactive platforms that balance clean
                    design with powerful functionality.
                </p>
                <div className="flex gap-4">
                    <a
                        href="https://wa.me/6283193785397"
                        target="_blank"
                        className="inline-block bg-white text-black font-semibold px-8 py-3 rounded-full hover:bg-purple-500 hover:text-white transition"
                    >
                        LET’S TALK
                    </a>
                    <a
                        href="#project"
                        className="px-6 py-3 border border-gray-400 rounded-full font-medium hover:border-purple-400 hover:text-purple-300 transition"
                    >
                        My Work
                    </a>
                </div>
            </div>

            <div className="mt-10 md:mt-0">
                <div className="relative w-[280px] md:w-[450px] md:h-[584px] overflow-hidden flex justify-center items-center">
                    <img src="aset/Hero Image.png" alt="Irham" className="object-cover w-full h-full" />
                    <div className="absolute inset-0 mix-blend-overlay" />
                </div>
            </div>
        </section>
    );
}
