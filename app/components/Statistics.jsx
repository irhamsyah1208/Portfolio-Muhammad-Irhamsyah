export default function Statistics() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto px-4 justify-items-center py-8">
            <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg p-6 text-center border border-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:bg-gray-700 w-72">
                <div className="text-4xl font-bold text-white mb-2">
                    2<span className="text-purple-500">+</span>
                </div>
                <div className="text-lg text-gray-300 font-medium">
                    Years of experience
                </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg p-6 text-center border border-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:bg-gray-700 w-72">
                <div className="text-4xl font-bold text-white mb-2">
                    10<span className="text-purple-500">+</span>
                </div>
                <div className="text-lg text-gray-300 font-medium">
                    Projects completed
                </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg p-6 text-center border border-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:bg-gray-700 w-72">
                <div className="text-4xl font-bold text-white mb-2">
                    100<span className="text-purple-500">%</span>
                </div>
                <div className="text-lg text-gray-300 font-medium">Client Satisfy</div>
            </div>
        </div>
    );
}