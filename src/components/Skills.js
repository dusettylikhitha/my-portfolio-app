export default function Skills() {
  const skills = [
    { name: "HTML5", color: "bg-orange-500" },
    { name: "CSS3", color: "bg-blue-500" },
    { name: "JavaScript", color: "bg-yellow-400 text-black" },
    { name: "React.js", color: "bg-cyan-400 text-black" },
    { name: "Node.js", color: "bg-green-500" },
    { name: "Express.js", color: "bg-gray-600" },
    { name: "MongoDB", color: "bg-green-600" },
    { name: "MySQL", color: "bg-blue-700" },
    { name: "Tailwind CSS", color: "bg-sky-400 text-black" },
    { name: "Git & GitHub", color: "bg-gray-700" },
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-gray-900 text-center text-white"
    >
      <h2 className="text-4xl font-bold mb-10">My Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 max-w-4xl mx-auto px-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg shadow-lg font-semibold ${skill.color}`}
          >
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
}
