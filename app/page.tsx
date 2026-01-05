// "use client";

// import React, { useState, useEffect, useRef } from 'react';
// import { Menu, X, ArrowRight } from 'lucide-react';
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
// gsap.registerPlugin(ScrollTrigger);

// const PragyanWebsite = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const heroRef = useRef(null);
//   const footerLinks = [
//     {
//       title: "Home",
//       submenu: ["Committees", "Courses", "News", "Events"],
//     },
//     {
//       title: "Academics",
//       submenu: ["B.B.A", "B.COM.", "B.C.A", "M.COM.", "M.SC.", "B.A.", "B.SC."],
//     },
//   ];
//   // Light floating particles
//   const particles = useRef(
//     Array.from({ length: 30 }, () => ({
//       left: Math.random() * 100,
//       top: Math.random() * 100,
//       size: Math.random() * 4 + 1,
//       delay: Math.random() * 10,
//       duration: Math.random() * 25 + 20
//     }))
//   ).current;

//   // GSAP ScrollTrigger - Smooth brain expansion
//   useEffect(() => {
//     if (!heroRef.current) return;

//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: heroRef.current,
//         start: "top top",
//         end: "+=80%",
//         scrub: 1,
//         pin: true,
//         anticipatePin: 1,
//         invalidateOnRefresh: true,
//       }
//     });

//     // Brain grows, rotates, then fades
//     tl.to(".brain-svg", {
//       scale: 12,
//       rotate: 240,
//       ease: "power2.inOut",
//     }, 0)
//       .to(".brain-svg", {
//         opacity: 0,
//         ease: "power1.in",
//       }, 0.7)
//       .to(".particles-container", { opacity: 0 }, 0.5)
//       .to(".hero-content", { opacity: 0.4, y: -80 }, 0.5);

//     return () => {
//       tl.kill();
//       ScrollTrigger.getAll().forEach(st => st.kill());
//     };
//   }, []);

//   return (
//     <div className="relative bg-black text-white font-sans overflow-x-hidden">
//       <style>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0) translateX(0); }
//           50% { transform: translateY(-30px) translateX(20px); }
//         }
//         .particle { 
//           animation: float linear infinite; 
//           will-change: transform; 
//         }
//       `}</style>

//       {/* Navigation */}
//       <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex justify-between backdrop-blur-md bg-black/70 border-b border-purple-900/20">
//         <div className="text-2xl md:text-3xl font-bold tracking-tighter">PRAGYAN</div>
//         <button onClick={() => setMenuOpen(!menuOpen)} className="z-50">
//           {menuOpen ? <X size={36} /> : <Menu size={36} />}
//         </button>
//       </nav>

//       {/* Full Screen Menu */}
//       <div className={`fixed inset-0 bg-black z-40 flex items-center justify-center transition-opacity duration-700 ${menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
//         <div className="text-center space-y-8 md:space-y-12">
//           {['Services', 'Portfolio', 'About Us', 'Projects', 'Contact', 'Careers'].map((item, i) => (
//             <div key={item} className="overflow-hidden">
//               <a
//                 href={`#${item.toLowerCase().replace(' ', '-')}`}
//                 onClick={() => setMenuOpen(false)}
//                 className="block text-4xl md:text-5xl lg:text-6xl font-light hover:text-purple-400  "
//                 style={{
//                   transform: menuOpen ? 'translateY(0)' : 'translateY(120%)',
//                   opacity: menuOpen ? 1 : 0,
//                   transition: `all 0.8s cubic-bezier(0.77, 0, 0.175, 1) ${i * 0.1}s`
//                 }}
//               >
//                 {item}
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Hero Section - Your Original SVG Brain + Premium Layout */}
//       <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
//         {/* Floating Particles */}
//         <div className="particles-container absolute inset-0 pointer-events-none">
//           {particles.map((p, i) => (
//             <div
//               key={i}
//               className="particle absolute rounded-full bg-purple-500/30 blur-sm"
//               style={{
//                 width: `${p.size}px`,
//                 height: `${p.size}px`,
//                 left: `${p.left}%`,
//                 top: `${p.top}%`,
//                 animationDelay: `${p.delay}s`,
//                 animationDuration: `${p.duration}s`,
//               }}
//             />
//           ))}
//         </div>

//         {/* Your Original Beautiful Brain SVG */}
//         <div className="absolute inset-0 flex items-center justify-end pointer-events-none">
//           <svg
//             viewBox="0 0 400 400"
//             className="brain-svg w-full max-w-md md:max-w-2xl h-auto"
//             style={{
//               filter: 'drop-shadow(0 0 40px rgba(168, 85, 247, 0.6))',
//               transformOrigin: '70% 50%',
//               willChange: 'transform, opacity',
//             }}
//           >
//             <defs>
//               <radialGradient id="brainGrad1" cx="50%" cy="50%">
//                 <stop offset="0%" stopColor="#a855f7" stopOpacity="1" />
//                 <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
//                 <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.3" />
//               </radialGradient>
//               <radialGradient id="brainGrad2" cx="50%" cy="50%">
//                 <stop offset="0%" stopColor="#c084fc" stopOpacity="0.9" />
//                 <stop offset="100%" stopColor="#9333ea" stopOpacity="0.4" />
//               </radialGradient>
//               <filter id="glow">
//                 <feGaussianBlur stdDeviation="3" result="coloredBlur" />
//                 <feMerge>
//                   <feMergeNode in="coloredBlur" />
//                   <feMergeNode in="SourceGraphic" />
//                 </feMerge>
//               </filter>
//             </defs>

//             {/* Neural Connections */}
//             <g stroke="#8b5cf6" strokeWidth="2" fill="none" opacity="0.4" filter="url(#glow)">
//               <line x1="200" y1="200" x2="280" y2="140" strokeWidth="2.5" />
//               <line x1="200" y1="200" x2="120" y2="130" strokeWidth="2.5" />
//               <line x1="200" y1="200" x2="260" y2="270" strokeWidth="2.5" />
//               <line x1="200" y1="200" x2="130" y2="280" strokeWidth="2.5" />
//               <line x1="280" y1="140" x2="310" y2="100" strokeWidth="1.5" />
//               <line x1="120" y1="130" x2="80" y2="110" strokeWidth="1.5" />
//               <line x1="260" y1="270" x2="280" y2="310" strokeWidth="1.5" />
//               <line x1="130" y1="280" x2="90" y2="300" strokeWidth="1.5" />
//             </g>

//             {/* Main Neural Nodes */}
//             <g filter="url(#glow)">
//               <circle cx="200" cy="200" r="50" fill="url(#brainGrad1)" opacity="0.9" />
//               <circle cx="200" cy="200" r="45" fill="none" stroke="#a855f7" strokeWidth="2" opacity="0.6" />
//               <circle cx="280" cy="140" r="32" fill="url(#brainGrad2)" opacity="0.85" />
//               <circle cx="120" cy="130" r="28" fill="url(#brainGrad2)" opacity="0.8" />
//               <circle cx="260" cy="270" r="35" fill="url(#brainGrad2)" opacity="0.85" />
//               <circle cx="130" cy="280" r="26" fill="url(#brainGrad2)" opacity="0.8" />
//               <circle cx="310" cy="100" r="22" fill="url(#brainGrad2)" opacity="0.75" />
//               <circle cx="80" cy="110" r="20" fill="url(#brainGrad2)" opacity="0.7" />
//               <circle cx="280" cy="310" r="24" fill="url(#brainGrad2)" opacity="0.75" />
//               <circle cx="90" cy="300" r="18" fill="url(#brainGrad2)" opacity="0.7" />
//             </g>

//             {/* Pulsing Core Ring */}
//             <circle cx="200" cy="200" r="50" fill="none" stroke="#a855f7" strokeWidth="1" opacity="0.4">
//               <animate attributeName="r" values="50;60;50" dur="3s" repeatCount="indefinite" />
//               <animate attributeName="opacity" values="0.4;0.1;0.4" dur="3s" repeatCount="indefinite" />
//             </circle>
//           </svg>
//         </div>

//         {/* Hero Content - Text Left, Button Right */}
//         <div className="hero-content relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
//           <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
//             {/* Left: Text */}
//             <div className="text-center lg:text-left max-w-2xl">
//               <h1 className="text-4xl md:text-6xl lg:text-8xl font-emibold leading-tight tracking-tight">
//                 Connecting people,<br />
//                 building brands,<br />
//                 driving results.
//               </h1>
//               <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
//                 At Pragyan Marketing, we combine expertise and integrity to make your business visible, credible, and unstoppable.
//               </p>
//               {/* Right: Start Project Button */}
//             <div className="mt-6">
//               <button className="group px-10 py-6 bg-purple-600 hover:bg-purple-500 rounded-full text-xl flex items-center gap-5 transition-all duration-500 hover:scale-110 shadow-2xl shadow-purple-600/60">
//                 Start a project
//                 <ArrowRight className="group-hover:translate-x-4 transition-transform duration-300" size={28} />
//               </button>
//             </div>
//             </div>


//           </div>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section id="services" className="py-32 px-6 md:px-12">
//         <div className="max-w-6xl mx-auto text-center">
//           <p className="text-2xl md:text-4xl font-light text-gray-200 mb-20 max-w-5xl mx-auto leading-relaxed">
//             Every brand is like a jigsaw puzzle; we provide the missing piece — clever ideas, sharp strategies, with campaigns that spark connections and make the brand unforgettable.
//           </p>
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               'Digital Marketing Strategy',
//               'Branding & Identity',
//               'Search Engine Optimization (SEO)',
//               'Social Media Marketing (SMM)',
//               'Content Marketing',
//               'Website Design & Development'
//             ].map((service) => (
//               <div key={service} className="p-8 border border-gray-800 hover:border-purple-500 rounded-2xl transition-all duration-500 hover:bg-purple-950/20 hover:shadow-lg hover:shadow-purple-500/30">
//                 <h3 className="text-xl font-light group-hover:text-purple-400 transition-colors">{service}</h3>
//               </div>
//             ))}
//           </div>
//           <button className="mt-16 px-10 py-4 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white rounded-full transition-all duration-300 text-lg">
//             Get a quote
//           </button>
//         </div>
//       </section>

//       {/* Portfolio */}
//       <section id="portfolio" className="py-32 px-6 md:px-12 bg-gradient-to-b from-black via-purple-950/10 to-black">
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-5xl md:text-7xl font-light mb-16 tracking-tight">Portfolio</h2>
//           <div className="h-96 bg-gray-900/50 rounded-2xl border border-gray-800 flex items-center justify-center">
//             <p className="text-gray-500 text-lg">Brand logos showcase coming soon</p>
//           </div>
//         </div>
//       </section>

//       {/* About Us */}
//       <section id="about-us" className="py-32 px-6 md:px-12">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-5xl md:text-7xl font-light mb-16 text-center tracking-tight">About Us</h2>
//           <div className="space-y-12 text-lg md:text-xl text-gray-300 leading-relaxed">
//             <div>
//               <h3 className="text-3xl text-purple-400 mb-4">Vision</h3>
//               <p>To be the most trusted marketing partner for brands seeking clarity, creativity, and results.</p>
//             </div>
//             <div>
//               <h3 className="text-3xl text-purple-400 mb-4">Mission</h3>
//               <p>To deliver innovative, data-driven marketing strategies that help brands grow and thrive.</p>
//             </div>
//             <p className="text-2xl md:text-3xl font-light text-gray-200 pt-12 border-t border-gray-800">
//               Pragyan is the brain your brand has been looking for. We combine sharp thinking, creative ideas, and practical execution to help brands stand out. Every campaign, every concept, every connection is designed to make an impact. With us, your brand becomes smarter, stronger, and unforgettable.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Projects */}
//       <section id="projects" className="py-32 px-6 md:px-12 bg-gradient-to-b from-black via-purple-950/10 to-black">
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-5xl md:text-7xl font-light mb-16 tracking-tight">Our Projects</h2>
//           <div className="h-96 bg-gray-900/50 rounded-2xl border border-gray-800 flex items-center justify-center">
//             <p className="text-gray-500 text-lg">Project showcase coming soon</p>
//           </div>
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="contact" className="py-32 px-6 md:px-12 text-center">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-5xl md:text-7xl font-light mb-16 tracking-tight">Let's Start Your Project</h2>
//           <button className="px-12 py-6 bg-purple-600 hover:bg-purple-500 rounded-full text-xl shadow-2xl shadow-purple-600/60 transition-all hover:scale-105">
//             Get in touch
//           </button>
//           <div className="mt-12 space-y-2 text-gray-400 text-lg">
//             <p>Email: hello@pragyanmarketing.com</p>
//             <p>Phone: +91 XXX XXX XXXX</p>
//           </div>
//         </div>
//       </section>

//       {/* Careers */}
//       <section id="careers" className="py-32 px-6 md:px-12 text-center bg-gradient-to-b from-purple-950/20 to-black">
//         <h2 className="text-5xl md:text-7xl font-light mb-8 tracking-tight">Careers</h2>
//         <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">Join our team of innovative thinkers and creative minds.</p>
//         <button className="px-10 py-4 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white rounded-full transition-all duration-300">
//           View openings
//         </button>
//       </section>

//       {/* Footer */}
//       <footer className="text-white">
//       <div className="max-w-7xl mx-auto px-4 py-12">

//         {/* Top Section */}
//         <div className="flex flex-col lg:flex-row gap-10 border-b border-gray-700 pb-10">

//           {/* Logo & Description */}
//           <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6 lg:w-1/2">
//             <img
//               src="/logo.png"
//               alt="College Logo"
//               className="h-32 sm:h-40"
//             />
//           </div>

//           {/* Links Section */}
//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-8 lg:w-1/2">

//             {footerLinks.map((section) => (
//               <div key={section.title}>
//                 <h4 className="text-lg font-bold mb-4 text-gray-200">
//                   {section.title}
//                 </h4>
//                 <ul className="space-y-2 text-sm text-gray-400 font-semibold">
//                   {section.submenu.map((item) => (
//                     <li
//                       key={item}
//                       className="hover:text-white transition cursor-pointer"
//                     >
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}

//             {/* Contact */}
//             <div>
//               <h4 className="text-lg font-bold mb-4 text-gray-200">
//                 Contact Us
//               </h4>
//               <ul className="space-y-2 text-sm text-gray-400 font-semibold">
//                 <li>Dumas Road, Vesu</li>
//                 <li>Surat – 395007</li>
//                 <li>Phone: 8866661565</li>
//                 <li>Email: sascma@yahoo.com</li>
//               </ul>
//               {/* Social Icons */}
//               <div className="flex items-center gap-3 mt-3">
//                 <a href="#" className="text-gray-400 border border-gray-400 hover:border-white p-1 rounded   hover:text-white transition">
//                   <FaFacebookF size={16} />
//                 </a>
//                 <a href="#" className="text-gray-400 border border-gray-400 hover:border-white p-1 rounded  hover:text-white transition">
//                   <FaTwitter size={16} />
//                 </a>
//                 <a href="#" className="text-gray-400 border border-gray-400 hover:border-white p-1 rounded hover:text-white transition">
//                   <FaInstagram size={16} />
//                 </a>
//                 <a href="#" className="text-gray-400 border border-gray-400 hover:border-white p-1 rounded hover:text-white transition">
//                   <FaLinkedinIn size={16} />
//                 </a>
//                 <a href="#" className="text-gray-400 border border-gray-400 hover:border-white p-1 rounded hover:text-white transition">
//                   <FaYoutube size={16} />
//                 </a>
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="mt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 gap-4">
//           <p className="text-center md:text-left">
//             © 2025 SASCMA College | Proudly created by <a href="https://www.megascale.in/" target="_blank" className="text-decoration-none text-white">@Megascale</a>
//           </p>
//           <div className="flex items-center gap-3">
//             <span className="hover:text-white cursor-pointer">Privacy Policy</span>
//             <span>|</span>
//             <span className="hover:text-white cursor-pointer">Terms of Use</span>
//           </div>
//         </div>

//       </div>
//     </footer>
//     </div>
//   );
// };

// export default PragyanWebsite;














import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import Services from "@/app/components/Services";
import Portfolio from "@/app/components/Portfolio";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import StackSection from "@/app/components/StackSection";
import Marquee from "@/app/components/Marquee";
import AboutUs from "@/app/components/AboutUs";
import ServicesContent from "@/app/components/ServicesContent";
import TestimonialSection from "@/app/components/TestimonialSection";
import WhyChooseUsSection from "@/app/components/WhyChooseUsSection";

export default function Page() {
  return (
    <>
      {/* <Header /> */}

      {/* <StackSection index={1}> */}
      <Hero />
      {/* </StackSection> */}

      
      {/* <StackSection index={2}> */}
      {/* </StackSection> */}
      <WhyChooseUsSection />
      <Services />

      {/* <StackSection index={3}> */}
      <Portfolio />
      {/* </StackSection> */}
      {/* <TestimonialSection /> */}

      {/* <StackSection index={4}> */}
      <AboutUs />
      <Marquee />
      <Contact />
      {/* <ServicesContent /> */}
      {/* </StackSection> */}

      {/* <Footer /> */}
    </>
  );
}

