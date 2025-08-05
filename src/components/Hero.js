export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center py-24 text-center bg-gradient-to-b from-purple-100 via-purple-200 to-purple-300">
      <h1 className="text-4xl font-bold text-purple-800 mb-3">
        Hi, I’m Likhitha 👋
      </h1>
      <p className="mt-2 text-lg text-purple-900 max-w-xl leading-relaxed">
        🚀 Software Enthusiast | Tech Explorer | Event Executive <br />
        Open to Opportunities in Tech, Business & Beyond
      </p>

      <div className="mt-6 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold text-white shadow-md hover:shadow-xl transition"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="px-6 py-3 bg-white hover:bg-purple-100 text-purple-700 rounded-lg font-semibold shadow-md hover:shadow-xl transition"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
