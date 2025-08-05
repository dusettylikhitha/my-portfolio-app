import profilePic from './assets/profile.jpg';
import { FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp, FaMedium } from "react-icons/fa";
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

export default function App() {
  return (
  <div className="flex min-h-screen text-white bg-gradient-to-br from-[#E6E6FA] via-[#D8BFD8] to-[#FFDAB9]">      
      {/* Left Fixed Sidebar */}
      <aside className="w-[300px] bg-gray-800/80 backdrop-blur-lg p-6 flex flex-col items-center fixed h-screen shadow-xl border-r border-gray-700">
        
        {/* Profile Image */}
        <img
          src={profilePic}
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-blue-500 mb-4"
        />

        {/* Name & Role */}
        <h1 className="text-2xl font-bold mt-2">Likhitha Dusetty</h1>
        <p className="text-gray-300 mb-6 text-sm text-center px-2">
          🚀 Software Enthusiast | Tech Explorer | Event Executive |
          Open to Opportunities in Tech, Business & Beyond
        </p>

        {/* Contact Info */}
        <div className="w-full bg-gray-800/70 p-4 rounded-xl mb-6 text-sm space-y-2 text-gray-300 shadow-md text-center">
          <p>📧 dusettylikhitha@gmail.com</p>
          <p>📱 +91 9391198813</p>
          <p>📍 Bangalore, India</p>
        </div>

        {/* Social Media Icons */}
        <div className="flex gap-4 text-xl mb-6">
          <a href="mailto:dusettylikhitha@gmail.com" className="p-3 bg-gray-700 rounded-full hover:bg-blue-500 transition transform hover:scale-110"><FaEnvelope /></a>
          <a href="https://www.linkedin.com/in/likhitha-dusetty/" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700 rounded-full hover:bg-blue-600 transition transform hover:scale-110"><FaLinkedin /></a>
          <a href="https://github.com/dusettylikhitha" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700 rounded-full hover:bg-gray-500 transition transform hover:scale-110"><FaGithub /></a>
          <a href="https://wa.me/919391198813" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700 rounded-full hover:bg-green-500 transition transform hover:scale-110"><FaWhatsapp /></a>
          <a href="https://medium.com/@likhithadusetty" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700 rounded-full hover:bg-white hover:text-black transition transform hover:scale-110"><FaMedium /></a>
        </div>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl font-semibold hover:scale-105 transition"
        >
          📄 View Resume
        </a>
      </aside>

      {/* Right Scrollable Content */}
      <main className="ml-[300px] w-[calc(100%-300px)] p-10 space-y-20 bg-gray-900/70 backdrop-blur-md rounded-l-3xl">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}
