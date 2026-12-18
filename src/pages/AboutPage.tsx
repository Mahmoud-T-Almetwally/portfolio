import { MdEmail as Mail } from "react-icons/md";
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

export default function AboutPage() {
  return (
    <div className="relative max-w-4xl mx-auto px-6 pt-32 pb-24 min-h-screen flex flex-col md:flex-row gap-16">
      <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
        <div className="w-48 h-48 rounded-full bg-slate-card/80 border-4 border-slate-border overflow-hidden mb-6">
          <img src="/profile.jpeg" alt="Mahmoud Tariq" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Mahmoud Tariq</h1>
        <h2 className="text-accent mb-6">AI Engineer & Developer</h2>
        
        <div className="flex gap-4 mb-8">
          <a href="https://github.com/Mahmoud-T-Almetwally" className="p-2 bg-slate-card rounded-full text-slate-400 hover:text-accent transition-colors"><Github size={20} /></a>
          <a href="https://linkedin.com/in/mahmoud-tariq-b671a0261/" className="p-2 bg-slate-card rounded-full text-slate-400 hover:text-accent transition-colors"><Linkedin size={20} /></a>
        </div>
        
        <a href="mailto:mahmoudtariq262@gmail.com" className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white py-3 px-6 rounded-lg font-medium transition-colors">
          <Mail size={18} /> Get in Touch
        </a>
      </div>

      <div className="md:w-2/3 prose prose-invert prose-lg prose-a:text-accent hover:prose-a:text-accent-hover">
        <h2>Hi, I'm Mahmoud.</h2>
        <p>I'm a professional AI Engineer and Software Developer. My expertise lies at the intersection of machine learning and production-ready software engineering. I'm currently pursuing a Master's degree in Computer Science (AI specialization) at Mansoura University.</p>
        
        <h3>What I Do</h3>
        <ul>
          <li><strong>Artificial Intelligence:</strong> Fine-tuning and deploying Large Language Models (LLMs), building robust Retrieval-Augmented Generation (RAG) pipelines, and developing custom machine learning solutions.</li>
          <li><strong>Software Engineering:</strong> Architecting scalable full-stack applications utilizing modern ecosystems like React, TypeScript, and Node.js.</li>
          <li><strong>Cloud & DevOps:</strong> Managing infrastructure, deployments, and CI/CD pipelines to ensure AI models run efficiently in production.</li>
        </ul>

        <h3>My Philosophy</h3>
        <p>I believe that the best AI is invisible—it simply makes the user experience seamless. I strive to build intuitive, fast, and elegant interfaces that abstract away the extreme complexities of the underlying models.</p>
        
        <blockquote>
          "The goal is not to build the smartest AI, but to build software that empowers the smartest humans."
        </blockquote>

        <h3>Education</h3>
        <ul>
          <li><strong>MSc in Computer Science — Artificial Intelligence</strong> · <em>Mansoura University</em><br />Currently enrolled in the graduate program, deepening my work in machine learning and AI systems while building production-grade AI platforms.</li>
          <li><strong>BSc in Computer Science</strong><br />Graduated with Honors.</li>
        </ul>
      </div>
    </div>
  );
}