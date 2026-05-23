import React, { useRef, useState } from 'react';
import './App.css';
import myIntroVideo from './assets/my-intro.mp4';
import myImage from './assets/me.png';
import byteBodhImg from './assets/Byte Bodh.png';
import movieMindImg from './assets/MovieMind.jpg';
import { 
  FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaVolumeMute, FaVolumeUp, 
  FaReact, FaMobileAlt, FaLaptopCode, FaServer, 
  FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaBriefcase,
  FaJava, FaPython, FaAws, FaGitAlt, FaBrain, FaBootstrap, FaDocker, FaVial, FaInfinity
} from 'react-icons/fa';
import { SiSpringboot, SiDjango, SiTailwindcss, SiJunit5 } from 'react-icons/si';

function App() {
  const aboutRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const handleVideoEnded = () => {
    if (aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-black relative">
      {/* Hero Section */}
      <section className="snap-start relative w-full h-screen overflow-hidden bg-black shrink-0 group">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={myIntroVideo}
          autoPlay
          muted={isMuted}
          onEnded={handleVideoEnded}
          playsInline
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/40 pointer-events-none"></div>
        <button 
          onClick={toggleMute}
          className="absolute bottom-10 right-10 z-20 p-4 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all transform hover:scale-110 border border-white/20"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? <FaVolumeMute size={24} /> : <FaVolumeUp size={24} />}
        </button>
        <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-20 lg:px-32 max-w-4xl pointer-events-none">
          <h1 className="text-white text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-lg">
            I'm Satyanarayana
          </h1>
          <p className="text-gray-200 text-2xl md:text-4xl font-light tracking-wide uppercase drop-shadow-md border-l-4 border-indigo-500 pl-4">
            full stack developer
          </p>
        </div>
      </section>

      {/* About Me Section */}
      <section ref={aboutRef} className="snap-start w-full h-screen flex flex-col md:flex-row bg-zinc-900 text-white shrink-0">
        <div className="w-full md:w-1/2 h-1/2 md:h-full">
          <img src={myImage} alt="Satyanarayana" className="w-full h-full object-cover object-center" />
        </div>
        <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center h-1/2 md:h-full">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 md:mb-8 text-white">About Me</h2>
          <p className="text-base md:text-xl text-gray-300 mb-8 md:mb-10 leading-relaxed font-light overflow-y-auto pr-2">
            I am a passionate Full Stack Developer with expertise in building scalable, user-friendly web applications. With a strong foundation in both front-end and back-end technologies, I love turning complex problems into simple, beautiful, and intuitive designs. When I'm not coding, you'll find me exploring new technologies, refining my craft, and contributing to the developer community.
          </p>
          <div className="flex gap-6 md:gap-8 mt-auto md:mt-0">
            <a href="https://github.com/satyanarayana" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform transform hover:scale-110 duration-300 text-2xl md:text-3xl"><FaGithub /></a>
            <a href="https://linkedin.com/in/satyanarayana" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-transform transform hover:scale-110 duration-300 text-2xl md:text-3xl"><FaLinkedin /></a>
            <a href="https://twitter.com/satyanarayana" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-transform transform hover:scale-110 duration-300 text-2xl md:text-3xl"><FaTwitter /></a>
            <a href="https://instagram.com/satyanarayana" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 transition-transform transform hover:scale-110 duration-300 text-2xl md:text-3xl"><FaInstagram /></a>
          </div>
        </div>
      </section>

      {/* MovieMind App Section */}
      <section className="snap-start w-full h-screen bg-black text-white shrink-0 flex flex-col md:flex-row items-center justify-center relative px-6 md:px-20 overflow-hidden">
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center pt-8 md:pt-0">
          <div className="relative border-zinc-800 bg-zinc-800 border-[6px] md:border-[10px] rounded-[2rem] md:rounded-[3rem] h-[320px] w-[150px] md:h-[500px] md:w-[240px] shadow-2xl transition-transform duration-500 hover:-translate-y-4 hover:shadow-indigo-500/40">
            <div className="absolute top-0 inset-x-0 h-[12px] md:h-[18px] bg-zinc-800 rounded-b-[1rem] w-[50%] mx-auto z-10"></div>
            <div className="rounded-[1.5rem] md:rounded-[2.2rem] overflow-hidden w-full h-full bg-zinc-950 flex items-center justify-center relative">
              <img src={movieMindImg} alt="MovieMind" className="w-[85%] h-[85%] object-contain" />
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center items-center md:items-start text-center md:text-left px-4 md:pr-20 pb-8 md:pb-0">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 text-indigo-400">MovieMind</h2>
          <p className="text-base md:text-2xl text-gray-300 leading-relaxed font-light mb-6 md:mb-8">
            A captivating movie quiz application designed for film enthusiasts. Features engaging trivia and challenges, proudly boasting over 1k+ active users on the Google Play Store.
          </p>
          <a href="https://play.google.com/store/apps/details?id=com.bytebodh.javify&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-semibold rounded-full transition-colors shadow-lg shadow-indigo-500/30">View on Play Store</a>
        </div>
      </section>

      {/* ByteBodh App Section */}
      <section className="snap-start w-full h-screen bg-zinc-900 text-white shrink-0 flex flex-col md:flex-row-reverse items-center justify-center relative px-6 md:px-20 overflow-hidden">
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center pt-8 md:pt-0">
          <div className="relative border-zinc-800 bg-zinc-800 border-[6px] md:border-[10px] rounded-[2rem] md:rounded-[3rem] h-[320px] w-[150px] md:h-[500px] md:w-[240px] shadow-2xl transition-transform duration-500 hover:-translate-y-4 hover:shadow-pink-500/40">
            <div className="absolute top-0 inset-x-0 h-[12px] md:h-[18px] bg-zinc-800 rounded-b-[1rem] w-[50%] mx-auto z-10"></div>
            <div className="rounded-[1.5rem] md:rounded-[2.2rem] overflow-hidden w-full h-full bg-zinc-950 flex items-center justify-center relative">
              <img src={byteBodhImg} alt="ByteBodh" className="w-[85%] h-[85%] object-contain" />
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center items-center md:items-start text-center md:text-left px-4 md:pl-20 pb-8 md:pb-0">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 text-pink-400">ByteBodh</h2>
          <p className="text-base md:text-2xl text-gray-300 leading-relaxed font-light mb-6 md:mb-8">
            A comprehensive student platform enabling users to effortlessly build mobile portfolios, receive real-time job notifications, download professional resumes, and much more.
          </p>
          <a href="https://play.google.com/store/apps/details?id=com.bytebodh.bytebodh&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-pink-600 hover:bg-pink-500 text-white text-lg font-semibold rounded-full transition-colors shadow-lg shadow-pink-500/30">View on Play Store</a>
        </div>
      </section>

      {/* Skills Section */}
      <section className="snap-start w-full min-h-screen md:h-screen bg-black text-white shrink-0 flex flex-col items-center justify-center py-12 md:py-10 px-4 md:px-20 relative overflow-hidden">
        <h2 className="text-4xl md:text-5xl font-bold mb-10 md:mb-16 text-white text-center z-10">My Skills</h2>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 w-full max-w-5xl z-10">
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-red-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaJava className="text-5xl md:text-6xl text-red-500 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Java</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaPython className="text-5xl md:text-6xl text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Python</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-green-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><SiSpringboot className="text-5xl md:text-6xl text-green-500 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Spring Boot</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-cyan-400/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaReact className="text-5xl md:text-6xl text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">ReactJS</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaReact className="text-5xl md:text-6xl text-cyan-500 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">React Native</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-orange-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaAws className="text-5xl md:text-6xl text-orange-500 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">AWS</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-orange-600/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaGitAlt className="text-5xl md:text-6xl text-orange-600 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Git</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-emerald-600/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><SiDjango className="text-5xl md:text-6xl text-emerald-600 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Django</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaBrain className="text-5xl md:text-6xl text-purple-500 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">AI & ML</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-[#7952B3]/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaBootstrap className="text-5xl md:text-6xl text-[#7952B3] mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Bootstrap</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-[#38B2AC]/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><SiTailwindcss className="text-5xl md:text-6xl text-[#38B2AC] mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Tailwind CSS</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-[#2496ED]/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaDocker className="text-5xl md:text-6xl text-[#2496ED] mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Docker</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-green-400/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaVial className="text-5xl md:text-6xl text-green-400 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">Mockito</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-[#25A162]/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><SiJunit5 className="text-5xl md:text-6xl text-[#25A162] mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">JUnit</h3></div>
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-2xl shadow-xl hover:shadow-indigo-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-zinc-800 w-[110px] md:w-[150px] group"><FaInfinity className="text-5xl md:text-6xl text-indigo-500 mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" /><h3 className="text-sm md:text-base font-bold text-center text-gray-300 group-hover:text-white transition-colors">DevOps</h3></div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="snap-start w-full min-h-screen md:h-screen bg-zinc-950 text-white shrink-0 flex flex-col items-center justify-center py-12 md:py-10 px-6 md:px-20 relative overflow-hidden">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 md:mb-16 text-white text-center z-10">Work Experience</h2>
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl z-10">
          <div className="flex-1 bg-black p-10 rounded-3xl border border-zinc-800 hover:border-indigo-500 transition-colors duration-300 group shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-300"><FaBriefcase className="text-9xl text-indigo-400" /></div>
            <div className="relative z-10">
              <span className="inline-block px-4 py-1 bg-indigo-500/20 text-indigo-400 font-semibold rounded-full text-sm mb-6 border border-indigo-500/30">Full Stack Developer</span>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">Vyntra Nexus</h3>
              <p className="text-gray-400 text-sm md:text-base mb-6 font-mono">Present</p>
              <p className="text-gray-300 text-lg leading-relaxed font-light">
                Architecting and developing highly scalable full-stack web applications. Collaborating closely with cross-functional teams to design robust databases, craft responsive user interfaces, and deploy secure backend APIs.
              </p>
            </div>
          </div>
          
          <div className="flex-1 bg-black p-10 rounded-3xl border border-zinc-800 hover:border-pink-500 transition-colors duration-300 group shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-300"><FaBriefcase className="text-9xl text-pink-400" /></div>
            <div className="relative z-10">
              <span className="inline-block px-4 py-1 bg-pink-500/20 text-pink-400 font-semibold rounded-full text-sm mb-6 border border-pink-500/30">Full Stack Developer</span>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">Amplinova</h3>
              <p className="text-gray-400 text-sm md:text-base mb-6 font-mono">Previous</p>
              <p className="text-gray-300 text-lg leading-relaxed font-light">
                Spearheaded the development of core product features. Optimized database queries, modernized the frontend architecture with React, and implemented robust CI/CD pipelines to streamline deployments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="snap-start w-full min-h-screen md:h-screen bg-zinc-900 text-white shrink-0 flex flex-col items-center justify-center py-12 md:py-10 px-6 md:px-20 relative overflow-hidden">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 md:mb-16 text-white text-center">Services I Offer</h2>
        <div className="flex flex-col lg:flex-row gap-6 w-full max-w-6xl">
          <div className="flex-1 bg-black p-8 md:p-10 rounded-3xl border border-zinc-800 hover:border-blue-500 transition-colors duration-300 group">
            <FaMobileAlt className="text-5xl md:text-6xl text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300 origin-left" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Mobile Development</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Crafting native and cross-platform mobile experiences that are intuitive, engaging, and performant across iOS and Android devices.
            </p>
          </div>
          <div className="flex-1 bg-black p-8 md:p-10 rounded-3xl border border-zinc-800 hover:border-indigo-500 transition-colors duration-300 group">
            <FaLaptopCode className="text-5xl md:text-6xl text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-300 origin-left" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Web Development</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              I build highly responsive, fast, and scalable web applications. From landing pages to complex dashboards, I deliver premium quality.
            </p>
          </div>
          <div className="flex-1 bg-black p-8 md:p-10 rounded-3xl border border-zinc-800 hover:border-pink-500 transition-colors duration-300 group">
            <FaServer className="text-5xl md:text-6xl text-pink-400 mb-6 group-hover:scale-110 transition-transform duration-300 origin-left" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">API Development</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Robust backend architectures, RESTful APIs, and secure server deployments. I ensure your data is processed efficiently and safely.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="snap-start w-full min-h-screen md:h-screen bg-black text-white shrink-0 flex flex-col items-center justify-center py-12 md:py-10 px-4 md:px-20 relative overflow-hidden">
        <div className="w-full max-w-6xl flex flex-col md:flex-row gap-12 md:gap-16 bg-zinc-900 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 border border-zinc-800 shadow-2xl">
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Work <span className="text-indigo-400">Together</span></h2>
            <p className="text-gray-300 text-lg md:text-xl mb-12 leading-relaxed font-light">
              Have a project in mind or just want to say hi? Feel free to reach out. I'm currently available for freelance projects and full-time opportunities.
            </p>
            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center text-indigo-400 text-2xl border border-zinc-800 shadow-lg"><FaEnvelope /></div>
                <p className="text-lg md:text-xl text-gray-200">sathichary581@gmail.com</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center text-pink-400 text-2xl border border-zinc-800 shadow-lg"><FaPhoneAlt /></div>
                <p className="text-lg md:text-xl text-gray-200">+91 7032488372</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center text-purple-400 text-2xl border border-zinc-800 shadow-lg"><FaMapMarkerAlt /></div>
                <p className="text-lg md:text-xl text-gray-200">Hyderabad, Telangana, India</p>
              </div>
            </div>
          </div>
          <div className="flex-1 mt-10 md:mt-0">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Your Name" className="w-full bg-black text-white px-6 py-4 rounded-xl border border-zinc-800 focus:outline-none focus:border-indigo-500 transition-colors text-lg" />
              <input type="email" placeholder="Your Email" className="w-full bg-black text-white px-6 py-4 rounded-xl border border-zinc-800 focus:outline-none focus:border-indigo-500 transition-colors text-lg" />
              <textarea placeholder="Your Message" rows="5" className="w-full bg-black text-white px-6 py-4 rounded-xl border border-zinc-800 focus:outline-none focus:border-indigo-500 transition-colors resize-none text-lg"></textarea>
              <button className="w-full py-4 mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-3 text-xl">
                <FaPaperPlane /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
