import { MdEmail as Mail } from "react-icons/md";
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    // Added `relative z-20` and `bg-slate-bg` to block the fixed particles
    <footer className="relative z-20 bg-slate-bg border-t border-slate-border">
      <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Mahmoud Tariq. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="https://github.com/Mahmoud-T-Almetwally" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-accent transition-colors">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com/in/mahmoud-tariq-b671a0261/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-accent transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="mailto:mahmoudtariq262@gmail.com" className="text-slate-400 hover:text-accent transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}