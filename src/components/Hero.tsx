import { FaArrowRight as ArrowRight } from "react-icons/fa";
import { CiUser as User } from "react-icons/ci";
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 flex flex-col md:flex-row items-center gap-12 w-full">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight drop-shadow-lg">
            Hi, I'm <span className="text-accent">Mahmoud Tariq</span>
          </h1>
          <p className="text-xl text-slate-300 font-sans max-w-lg drop-shadow">
            Professional AI Engineer & Software Developer building intelligent systems and elegant web experiences.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 pt-4 w-full sm:w-auto px-4 sm:px-0">
            <Link 
              to="/projects" 
              className="group relative overflow-hidden flex items-center justify-center bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              <div className="flex items-center gap-2 transition-transform duration-300 ease-in-out group-hover:translate-x-[13px]">
                <span>View Projects</span>
                
                <ArrowRight 
                  size={18} 
                  className="transition-all duration-300 ease-in-out group-hover:translate-x-8 group-hover:opacity-0" 
                />
              </div>
            </Link>
            <Link to="/about" className="flex items-center gap-2 border border-slate-border hover:border-accent text-slate-200 hover:text-accent px-6 py-3 rounded-lg font-medium transition-colors backdrop-blur-sm">
              <User size={18} /> About Me
            </Link>
          </div>
        </div>
        
        <div className="flex-shrink-0">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-slate-card/80 backdrop-blur-md border-4 border-accent/30 overflow-hidden shadow-2xl shadow-accent/20">
            <img 
  src="/profile.jpeg" 
  alt="Mahmoud Tariq" 
  className="w-full h-full object-cover"
/>
          </div>
        </div>
      </div>
    </section>
  );
}