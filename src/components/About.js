export default function About() {
  return (
    <section
      id="about"
      className="bg-gray-900 text-white py-20 px-6 md:px-20 lg:px-32"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated Heading */}
        <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 animate-pulse">
          About Me
        </h2>

        {/* About Content */}
        <div className="bg-gray-800/50 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-gray-700">
          <p className="text-lg leading-relaxed text-gray-300">
            I am a passionate{" "}
            <span className="text-blue-400 font-semibold">Software Enthusiast</span> and{" "}
            <span className="text-purple-400 font-semibold">Tech Explorer</span>{" "}
            with a keen interest in building innovative solutions that make an impact.
            I enjoy diving into new technologies, exploring the full stack of web
            development, and creating seamless user experiences.
          </p>

          <p className="text-lg leading-relaxed text-gray-300 mt-4">
            Beyond coding, I thrive in leadership and collaborative roles as an{" "}
            <span className="text-green-400 font-semibold">Event Executive</span>, 
            where I’ve honed my skills in communication, organization, and team
            management. My journey is driven by{" "}
            <span className="text-yellow-400 font-semibold">continuous learning</span>{" "}
            and I am always open to opportunities in{" "}
            <span className="text-pink-400 font-semibold">Tech, Business & Beyond</span>.
          </p>

          <p className="text-lg leading-relaxed text-gray-300 mt-4">
            Whether it’s building an interactive web application, analyzing data for
            insights, or contributing to community-driven events, I bring
            <span className="text-blue-300 font-semibold"> creativity</span>,{" "}
            <span className="text-purple-300 font-semibold">dedication</span>, and a{" "}
            <span className="text-green-300 font-semibold">growth mindset</span> to
            everything I do.
          </p>
        </div>
      </div>
    </section>
  );
}
