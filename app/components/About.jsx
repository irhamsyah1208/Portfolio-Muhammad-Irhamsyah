'use client'

export default function About() {
  return (
    <section
      id="about"
      className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 py-10 px-6 md:px-12 min-h-[80vh]"
    >
      {/* Left Content (Foto) */}
      <div className="flex justify-center items-center w-full md:w-1/2">
        <div className="relative w-[300px] h-[350px] md:w-[500px] md:h-[590px] overflow-hidden flex justify-center items-center">
          <img
            src="aset/About image.png"
            alt="Irham"
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 mix-blend-overlay" />
        </div>
      </div>
      {/* Right Content (Teks) */}
      <div className="w-full md:w-1/2 text-left">
        <span className="text-lg md:text-xl font-bold leading-tight text-purple-400">
          ABOUT ME
        </span>
        <h1 className="text-xl md:text-2xl font-extrabold leading-tight my-1">
          Aspiring full-stack developer,
          <br />
          Learning and creating,
          <br />
          impactful web projects.
        </h1>
        <p className="text-[#D0CFD3] mb-2">
          I specialize in both front-end and back-end development,
          <br />
          focus on creating clean, responsive, and user-friendly web
          <br />
          applications.
        </p>
        <p className="text-[#D0CFD3] mb-8">
          As a student developer, I'm continuously improving my skills
          <br />
          through real project and hands-on practice.
        </p>
        <div className="flex gap-4">
          <a
            href="aset/Muhammad-Irhamsyah-CV.pdf"
            download
            className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-purple-500 hover:text-white transition"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
