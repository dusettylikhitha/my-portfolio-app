export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website built with React and Tailwind CSS.",
      image: "https://source.unsplash.com/random/800x600/?website,portfolio",
      demo: "#",
      code: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800 text-center text-white">
      <h2 className="text-4xl font-bold mb-10">My Projects</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-lg shadow-lg overflow-hidden hover:scale-105 transition transform duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="flex justify-center gap-4">
                <a
                  href={project.demo}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded text-white"
                >
                  Demo
                </a>
                <a
                  href={project.code}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white"
                >
                  Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
