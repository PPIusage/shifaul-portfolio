"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Code2, 
  Video, 
  Globe, 
  Mail, 
  ExternalLink, 
  ArrowUpRight, 
  User, 
  Share2, 
  Megaphone,
  Layers,
  Zap,
  Briefcase
} from "lucide-react";

// DATA PROJECT
const PROJECTS = [
  { 
    id: 1, 
    type: "dev", 
    category: "FRONTEND DEVELOPMENT • 2026", 
    title: "OmniCS SaaS Dashboard", 
    image: "/cs-dashboard.png",
    link: "#" 
  },
  { 
    id: 2, 
    type: "video", 
    category: "MOTION & STORYTELLING • 2025", 
    title: "Showreel Video", 
    image: "/Showreel.jpg",
    link: "https://drive.google.com/file/d/1W95qcj6FvqYK1PZ0nkyg4aCjzKQ28wyZ/view?usp=sharing"
  },
  { 
    id: 3, 
    type: "dev", 
    category: "WEB APP • 2026", 
    title: "Fintrace: Personal Spending Analysis", 
    image: "/Fintrace.png",
    link: "https://bit.ly/Fintrace-app" 
  },
  { 
    id: 4, 
    type: "ads", 
    category: "GROWTH & PERFORMANCE • 2024", 
    title: "IDR 160M+ Ad Spend Management", 
    image: "/ads-performance.png",
    link: "#contact" 
  },
];

// DATA SKILLS
const SKILLS = [
  {
    title: "Web Development",
    desc: "Building performant web apps using Next.js, React, and Tailwind.",
    icon: <Code2 size={24} />,
    tools: "Next.js, Supabase, Vercel"
  },
  {
    title: "Video Editing",
    desc: "Crafting cinematic narratives and high-retention motion graphics.",
    icon: <Video size={24} />,
    tools: "Premiere Pro, After Effects"
  },
  {
    title: "Graphic Design",
    desc: "Designing moody, minimalist, and functional visual identities.",
    icon: <Layers size={24} />,
    tools: "Figma, Photoshop"
  },
  {
    title: "Ads Specialist",
    desc: "Data-driven scaling through Meta Ads and organic growth strategies.",
    icon: <Megaphone size={24} />,
    tools: "Meta Manager, Analytics"
  }
];

// DATA EXPERIENCE (Ganti sesuai pengalaman asli lo)
const EXPERIENCES = [
  {
    company: "Freelance Designer & Dev",
    role: "Full-stack Creative",
    period: "2024 — Present",
    desc: "Helping brands scaling through digital products and high-converting visual content."
  },
  {
    company: "Vidio (EMTEK Group)",
    role: "UI/UX Designer",
    period: "2025 (Project Based)",
    desc: "Crafting user-centric interfaces for Indonesia's leading streaming platform."
  },
  {
  company: "Performance Marketing Project",
  role: "Ads Specialist",
  period: "2024",
  desc: "Managed IDR 160M+ ad spend on Meta Ads. Optimized conversion funnels for E-commerce, achieving 93k+ high-intent outbound clicks."
}
];

export default function Home() {
  const [filter, setFilter] = useState("all");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#121212] text-[#e5e5e5] font-sans selection:bg-stone-800">
      
      {/* NAVBAR */}
      <nav className="flex justify-between p-8 md:px-16 items-center sticky top-0 bg-[#121212]/90 backdrop-blur-md z-50">
        <span 
          onClick={() => { setFilter("all"); window.scrollTo({top: 0, behavior: 'smooth'}); }}
          className="font-black tracking-tighter text-2xl cursor-pointer hover:opacity-70 transition-opacity"
        >
          SHIFAUL MUGHNI.
        </span>
        <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.3em] text-stone-500">
          <button onClick={() => scrollToSection('work-grid')} className="hover:text-white transition-colors">Work</button>
          <button onClick={() => scrollToSection('experience')} className="hover:text-white transition-colors">Experience</button>
          <button onClick={() => scrollToSection('contact')} className="text-white border-b border-white/30 pb-1 px-1 hover:border-white transition-all">Contact</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="px-8 md:px-16 pt-24 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="order-2 md:order-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-500 mb-6 flex items-center gap-2">
                    <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-stone-400 opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-stone-300"></span></span>
                    BASED IN INDONESIA • AVAILABLE FOR 2026 PROJECTS
                </p>
                <h1 className="text-6xl md:text-[90px] font-light tracking-tighter leading-[0.85] mb-10">
                    Digital <span className="italic font-serif text-white">presence</span> <br />
                    refined by <span className="text-stone-600">code, lens, & strategy.</span>
                </h1>
                <p className="text-lg md:text-xl text-stone-400 font-light leading-relaxed max-w-xl mb-12">
                    I'm <span className="text-white">Shifaul Mughni</span>. I bridge the gap between complex <span className="text-white underline decoration-stone-600 underline-offset-4">development</span>, cinematic <span className="text-white underline decoration-stone-600 underline-offset-4">storytelling</span>, and data-driven <span className="text-white underline decoration-stone-600 underline-offset-4">growth strategies</span>.
                </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="order-1 md:order-2 flex justify-center">
                <div className="relative group max-w-sm md:max-w-md w-full">
                    <img src="/shifaul-photo.png" alt="Shifaul Mughni" className="w-full h-auto grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100 transition-all duration-1000 rounded-sm" />
                </div>
            </motion.div>
        </div>
      </section>

      {/* EXPERTISE / SKILLS */}
      <section id="expertise" className="px-8 md:px-16 py-32 border-t border-stone-900 bg-stone-950/30">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-600 mb-16 flex items-center gap-2"><Zap size={14} className="text-stone-400" /> My Expertise</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {SKILLS.map((skill, index) => (
              <div key={index} className="group">
                <div className="text-stone-500 mb-6 group-hover:text-white transition-colors">{skill.icon}</div>
                <h3 className="text-xl font-medium mb-4">{skill.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed mb-6 font-light group-hover:text-stone-300 transition-colors">{skill.desc}</p>
                <div className="text-[9px] uppercase tracking-widest text-stone-700 font-bold">{skill.tools}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="px-8 md:px-16 py-32 border-t border-stone-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
             <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-600 mb-8 flex items-center gap-2"><Briefcase size={14}/> Background</p>
             <h2 className="text-4xl font-light tracking-tight">Professional <br /><span className="italic font-serif">Journey</span></h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-12">
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="group border-b border-stone-900 pb-12 last:border-0">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-medium group-hover:text-white transition-colors">{exp.company}</h3>
                    <p className="text-stone-500 italic font-serif mt-1">{exp.role}</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-stone-600">{exp.period}</span>
                </div>
                <p className="text-stone-400 font-light leading-relaxed max-w-xl">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT GRID */}
      <section id="work-grid" className="px-8 md:px-16 pt-32 pb-20 border-t border-stone-900 max-w-7xl mx-auto scroll-mt-20">
        <div className="flex justify-between items-end mb-20">
            <div><p className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-600 mb-4 italic">Selected Works</p><h2 className="text-4xl font-light tracking-tight">Featured <span className="italic font-serif">Projects</span></h2></div>
            <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                {["all", "dev", "video", "ads"].map((f) => (
                    <button key={f} onClick={() => setFilter(f)} className={`${filter === f ? "text-white underline underline-offset-8" : "hover:text-stone-300"} transition-colors uppercase`}>{f}</button>
                ))}
            </div>
        </div>
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {PROJECTS.filter(p => filter === "all" || p.type === filter).map((project) => (
                <motion.div key={project.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="aspect-[4/5] bg-stone-900 mb-8 overflow-hidden rounded-sm relative border border-white/5">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                    <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-3 rounded-full"><ArrowUpRight size={18} className="text-black" /></div>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-stone-600 mb-3">{project.category}</p>
                    <h3 className="text-3xl font-light tracking-tight group-hover:text-white transition-colors duration-500">{project.title}</h3>
                </a>
                </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="mt-60 px-8 md:px-16 border-t border-stone-900 pt-32 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-20 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-600 mb-8 italic">Let's connect</p>
            <h2 className="text-5xl md:text-8xl font-light tracking-tighter leading-none hover:italic cursor-pointer transition-all duration-700 text-white">
              <a href="mailto:shifaulmughni04@gmail.com">shifaulmughni04@gmail.com</a>
            </h2>
          </div>
          <div className="flex flex-col gap-6 text-right w-full md:w-auto text-stone-400">
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-600 tracking-[0.3em]">Socials</p>
            <div className="flex md:flex-col gap-6 md:gap-4 justify-end">
                <a href="https://linkedin.com/in/shifaulmughni" target="_blank" className="hover:text-white transition-colors flex items-center justify-end gap-2 text-[10px] uppercase font-bold tracking-widest">LinkedIn <ExternalLink size={12}/></a>
                <a href="https://instagram.com/shifaulmughni" target="_blank" className="hover:text-white transition-colors flex items-center justify-end gap-2 text-[10px] uppercase font-bold tracking-widest">Instagram <Globe size={12}/></a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}