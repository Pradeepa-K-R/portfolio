import React from 'react';
import profileImg from './Photo1.jpeg';

function App() {
  return (
    <div className="bg-slate-950 text-white font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden">
      
      {/* Custom CSS for smooth scrolling and background animations */}
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 10s infinite alternate; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>

      {/* 🌌 Modern Gradient Mesh Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/40 mix-blend-screen filter blur-[120px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-500/30 mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[700px] h-[700px] rounded-full bg-fuchsia-600/30 mix-blend-screen filter blur-[150px] animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* ======================================================== */}
        {/* FIXED HEADER */}
        {/* ======================================================== */}
        <header className="fixed top-0 left-0 w-full bg-slate-950/70 backdrop-blur-xl border-b border-white/10 z-50">
          <div className="flex justify-between items-center py-5 px-8 md:px-16 max-w-7xl mx-auto w-full">
            <div className="text-2xl font-bold tracking-wide cursor-pointer flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></span>
              Pradeepa K R  
            </div>
            <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
              <a href="#home" className="hover:text-cyan-400 transition duration-300">Home</a>
              <a href="#about" className="hover:text-cyan-400 transition duration-300">About</a>
              <a href="#skills" className="hover:text-cyan-400 transition duration-300">Skills</a>
              <a href="#projects" className="hover:text-cyan-400 transition duration-300">Projects</a>
              <a href="#contact" className="hover:text-cyan-400 transition duration-300">Contact</a>
            </nav>
          </div>
        </header>

        {/* ======================================================== */}
        {/* MAIN CONTENT */}
        {/* ======================================================== */}
        <main className="flex-grow">
          
          {/* Hero Section */}
          <section id="home" className="min-h-screen flex flex-col justify-center px-8 md:px-16 max-w-7xl mx-auto w-full pt-20">
            <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full">
              <div className="md:w-1/2 space-y-7 text-center md:text-left">
                <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-cyan-300 text-sm font-semibold mb-2">
                  🚀 Welcome to my portfolio
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
                  Hello, I'm <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Pradeepa</span>
                </h1>
                <h2 className="text-xl md:text-2xl text-gray-300 font-medium tracking-wide">
                  Frontend Web Developer & CSE Student
                </h2>
                <p className="text-gray-400 max-w-lg leading-relaxed text-lg mx-auto md:mx-0">
                  Transforming creative ideas into clean, functional code. I specialize in building interactive, user-centric web applications and modern digital experiences.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-5 pt-6 justify-center md:justify-start">
                  <a 
  href="/resume.pdf" 
  download="Pradeepa_Resume.pdf" 
  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transform hover:-translate-y-1 transition-all duration-300 text-base md:text-lg inline-flex items-center justify-center"
>
  Download Resume 📄
</a>
                  <a href="#projects" className="bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 text-gray-100 px-8 py-3.5 rounded-xl font-semibold transition duration-300 text-center transform hover:-translate-y-1">
                    View Projects
                  </a>
                </div>
              </div>

              <div className="md:w-1/2 flex justify-center relative">
                <div className="w-72 h-72 md:w-[22rem] md:h-[22rem] rounded-full p-2 bg-gradient-to-tr from-cyan-500 to-purple-600 shadow-[0_0_50px_rgba(168,85,247,0.3)]">
                  <div className="w-full h-full rounded-full border-4 border-slate-950 overflow-hidden bg-slate-900">
                    <img
                      src={profileImg}
                      alt="Pradeepa K R"
                      className="w-full h-full object-cover hover:scale-110 transition duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
{/* About Section */}
          <section id="about" className="min-h-screen flex flex-col justify-center px-8 md:px-16 max-w-7xl mx-auto w-full pt-20">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 md:p-14 rounded-[2.5rem] shadow-2xl w-full">
              <h3 className="text-3xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 inline-block">
                About Me
              </h3>
              <div className="w-full text-gray-300 leading-relaxed space-y-6 text-lg">
                <p>
                  I am a Computer Science Engineering student currently pursuing my second degree, driven by a deep passion for programming, problem-solving, and modern web development. My academic journey has provided me with a strong foundation in core concepts like Database Management and Operating Systems, which I continuously apply to write efficient and optimized code.
                </p>
                <p>
                  My recent internship with Future Interns was a significant milestone where I successfully bridged the gap between academic theories and real-world applications. During this time, I gained hands-on experience in designing and developing responsive, interactive user interfaces from scratch, focusing on clean architecture and seamless user experiences.
                </p>
                <p>
                  I specialize in building dynamic web applications using modern technologies like React, Tailwind CSS, Node.js, and MongoDB. Whether I am crafting a sleek e-commerce platform, adding complex animations to a UI redesign, or building interactive logic.
                </p>
                <p>
                  I am always looking for exciting opportunities to collaborate, innovate, and contribute to impactful projects that challenge my skills and help me grow as a developer.
                </p>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="min-h-screen flex flex-col justify-center px-8 md:px-16 max-w-7xl mx-auto w-full pt-20">
            <div className="w-full">
              <h3 className="text-3xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 inline-block pl-4">
                My Tech Stack & Core Skills
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { icon: "☕", name: "Java", color: "hover:shadow-orange-500/20" },
                  { icon: "📑", name: "Python", color: "hover:shadow-yellow-600/20" },
                  { icon: "💻", name: "C", color: "hover:shadow-blue-500/20" },
                  { icon: "⚛️", name: "React JS", color: "hover:shadow-cyan-500/20" },
                  { icon: "🎨", name: "Tailwind CSS", color: "hover:shadow-teal-500/20" },
                  { icon: "📜", name: "JavaScript", color: "hover:shadow-yellow-500/20" },
                  { icon: "🟢", name: "Node.js", color: "hover:shadow-green-500/20" },
                  { icon: "🍃", name: "MongoDB", color: "hover:shadow-green-600/20" }
                ].map((skill, i) => (
                  <div key={i} className={`bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl flex flex-col items-center justify-center gap-5 hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 shadow-xl ${skill.color} group text-center`}>
                    <div className="text-5xl md:text-6xl drop-shadow-lg transform group-hover:scale-110 transition duration-300">{skill.icon}</div>
                    <span className="font-semibold text-gray-200 tracking-wide text-sm md:text-lg">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="min-h-screen flex flex-col justify-center px-8 md:px-16 max-w-7xl mx-auto w-full pt-20">
            <div className="w-full">
              <h3 className="text-3xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 inline-block pl-4">
                Featured Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                {[
                  { 
                    title: "KitKat Website Redesign", 
                    tech: ["HTML", "CSS", "JS"], 
                    desc: "Modern frontend redesign with the theme 'Digital Break', focusing on animations and responsive UI.",
                    link: "https://future-fs-03-eta.vercel.app/",
                    // Inga unga actual project screenshot image name tharanum (e.g., "/kitkat-bg.jpg")
                    image: "kitkat.png" 
                  },
                  { 
                    title: "E-Commerce Web Page", 
                    tech: ["React", "Tailwind", "UI/UX"], 
                    desc: "A fully responsive e-commerce interface with modern product displays and seamless user experience.",
                    link: "https://future-fs-02-pink.vercel.app/",
                    image: "ecommerce.png"
                  },
                  { 
                    title: "Echo Syntax", 
                    tech: ["Frontend", "JS", "CSS"], 
                    desc: "An interactive web application showcasing modern web design, dynamic layouts, and smooth interactions.",
                    link: "https://echo-syntax-wb28.vercel.app/",
                    image: "echo.jpeg"
                  }
                ].map((proj, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 flex flex-col shadow-2xl group">
                    
                    {/* Project Thumbnail Image */}
                    <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden relative border border-white/5">
                      <img 
                        src={proj.image} 
                        alt={proj.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                      />
                    </div>

                    <h4 className="text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-cyan-400 transition duration-300">{proj.title}</h4>
                    <p className="text-gray-400 text-base mb-8 flex-grow leading-relaxed">
                      {proj.desc}
                    </p>
                    <div className="flex gap-2.5 mb-8 flex-wrap">
                      {proj.tech.map(t => (
                        <span key={t} className="bg-white/10 border border-white/5 text-xs px-4 py-2 rounded-full text-cyan-300 font-medium tracking-wide">
                          {t}
                        </span>
                      ))}
                    </div>
                    {/* Live Demo Button */}
                    <a href={proj.link} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2.5 w-full bg-white/5 border border-white/10 hover:bg-cyan-500/20 hover:text-cyan-300 hover:border-cyan-500/50 text-white py-3.5 rounded-xl text-sm font-semibold transition-all duration-300">
                      Live Demo ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

{/* Contact Section */}
          <section id="contact" className="min-h-screen flex flex-col justify-center items-center px-8 md:px-16 max-w-7xl mx-auto w-full pt-20 pb-10">
            <h3 className="text-3xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 inline-block text-center">
              Get In Touch
            </h3>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-10 md:p-14 shadow-2xl w-full max-w-3xl text-center">
              <h4 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6">
                Let's work <span className="text-cyan-400">together.</span>
              </h4>
              <p className="text-gray-400 text-lg leading-relaxed max-w-lg mx-auto mb-10">
                I'm currently available to take on new projects, internships, and collaborations. Feel free to reach out to me directly!
              </p>
              
              <div className="flex flex-col items-center gap-8">
                
                {/* Normal Text: Mobile and Email */}
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-gray-300 w-full justify-center">
                  <div className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 px-6 py-4 rounded-2xl w-full sm:w-auto">
                    <span className="text-2xl">📞</span>
                    <span className="font-medium text-lg tracking-wide">+91 9585487977</span>
                  </div>
                  <div className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 px-6 py-4 rounded-2xl w-full sm:w-auto">
                    <span className="text-2xl">📧</span>
                    <span className="font-medium text-lg tracking-wide">princesspradee28@example.com</span>
                  </div>
                </div>

                {/* Clickable Links: LinkedIn and GitHub */}
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 w-full justify-center mt-2">
                  <a href="https://www.linkedin.com/in/pradeepa2812/" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 text-gray-300 hover:text-cyan-400 bg-white/5 border border-white/10 hover:bg-cyan-500/10 hover:border-cyan-500/50 px-8 py-4 rounded-2xl transition duration-300 group shadow-lg w-full sm:w-auto">
                    <span className="text-2xl group-hover:scale-110 transition duration-300">💼</span>
                    <span className="font-medium text-lg tracking-wide">LinkedIn</span>
                  </a>
                  
                  <a href="https://github.com/Pradeepa-K-R" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 text-gray-300 hover:text-cyan-400 bg-white/5 border border-white/10 hover:bg-cyan-500/10 hover:border-cyan-500/50 px-8 py-4 rounded-2xl transition duration-300 group shadow-lg w-full sm:w-auto">
                    <span className="text-2xl group-hover:scale-110 transition duration-300">🐙</span>
                    <span className="font-medium text-lg tracking-wide">GitHub</span>
                  </a>
                </div>

              </div>
            </div>
          </section>
        </main>

        {/* ======================================================== */}
        {/* FOOTER */}
        {/* ======================================================== */}
        <footer className="w-full py-6 text-center border-t border-white/10 bg-slate-950/50 backdrop-blur-md relative mt-auto">
          <p className="text-gray-500 text-sm tracking-wide">
            © {new Date().getFullYear()} Pradeepa K R. All rights reserved. Built with React & Tailwind CSS.
          </p>
        </footer>

      </div> 
    </div>
  );
}

export default App;