import hpLogo from "../assets/logos/hp.png";
import be10xLogo from "../assets/logos/be10x.png";
import kodnestLogo from "../assets/logos/Kodnest.png";   
import snbLogo from "../assets/logos/snb.png";       
import codetantraLogo from "../assets/logos/codetantra.png";

export default function Certifications() {
  const certifications = [
    {
      title: "Agile Project Management",
      issuer: "HP Foundation",
      year: "2024",
      logo: hpLogo,
      link: "https://www.life-global.org/certificate/f280603c-c1e9-4e24-a4de-a84de849b350",
      skills: ["Agile Methodology", "Team Collaboration", "Project Planning"],
    },
    {
      title: "AI TOOLS WORKSHOP",
      issuer: "Be10x",
      year: "2024",
      logo: be10xLogo,
      link: "https://verify.be10x.ai/certificate/9318e7f9-0234-4ea4-9390-efad88624b8b109562",
      skills: ["AI Tools", "Automation", "Productivity Boost"],
    },
    {
      title: "Java & Python Full Stack Development And Testing",
      issuer: "KodNest",
      year: "2024",
      logo: kodnestLogo,
      link: "https://production-resume-builder.s3.ap-south-1.amazonaws.com/certificates/KODR5U99C-Likhitha/certificate.pdf",
      skills: ["Java", "Python", "Spring Boot", "React", "SQL"],
    },
    {
      title: "Funeral Director Or Embalmer Or Internship",
      issuer: "SMART NUTS AND BOLTS [SNB]",
      year: "2022",
      logo: snbLogo,
      link: "https://verify.be10x.ai/certificate/9318e7f9-0234-4ea4-9390-efad88624b8b109562",
      skills: ["Internship Experience", "Documentation", "Teamwork"],
    },
    {
      title: "Python Programming",
      issuer: "CodeTantra",
      year: "2022",
      logo: codetantraLogo,
      link: "https://vemu.codetantra.com/cert/certificate.jsp?certId=CT132-rAZZW5E-cbi",
      skills: ["Python Basics", "OOP", "Problem Solving"],
    },
  ];

  return (
    <section
      id="certifications"
      className="bg-gray-900 text-white py-20 px-6 md:px-20 lg:px-32"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
          Certifications
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {certifications.map((cert, index) => (
            <a
              key={index}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex flex-col items-center shadow-xl hover:scale-105 hover:border-green-400 transition transform"
            >
              {/* Logo */}
              <img src={cert.logo} alt={cert.title} className="w-16 h-16 mb-4 object-contain" />

              {/* Title & Info */}
              <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
              <p className="text-gray-400 text-sm">{cert.issuer}</p>
              <span className="text-gray-500 text-xs mt-2">{cert.year}</span>

              {/* Skills Learned */}
              {cert.skills && (
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  {cert.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-green-600/30 text-green-400 text-xs px-3 py-1 rounded-full border border-green-500/40 
                                 transform transition duration-300 hover:scale-110 hover:bg-green-500 hover:text-white cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
