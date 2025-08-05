import { FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp, FaMedium } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gray-900 text-center text-white"
    >
      <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
      <p className="text-gray-400 mb-8">
        Have a project in mind or just want to say hi?  
        Connect with me through any of these platforms:
      </p>

      <div className="flex justify-center gap-6 mb-8 text-3xl">
        {/* Email */}
        <a
          href="mailto:dusettylikhitha@gmail.com"
          className="hover:text-blue-400 transition"
        >
          <FaEnvelope />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/likhitha-dusetty/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-500 transition"
        >
          <FaLinkedin />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/dusettylikhitha"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-400 transition"
        >
          <FaGithub />
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919391198813"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-500 transition"
        >
          <FaWhatsapp />
        </a>

        {/* Medium */}
        <a
          href="https://medium.com/@likhithadusetty"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
        >
          <FaMedium />
        </a>
      </div>

      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} Likhitha. All rights reserved.
      </p>
    </section>
  );
}
