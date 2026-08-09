import Hero from '../components/Hero';
import AboutSummary from '../components/AboutSummary';
import LatestProjects from '../components/LatestProjects';
import LatestBlogPosts from '../components/LatestBlogPosts';
import FlowParticles from '../components/FlowParticles';

export default function Home() {
  return (
    <div className="relative w-full ">
      
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center bg-slate-bg">
        
        <div className="absolute w-[150vmax] h-[150vmax] animate-slow-spin bg-[conic-gradient(transparent_0deg,rgba(59,130,246,0.15)_60deg,transparent_120deg,transparent_240deg,rgba(59,130,246,0.15)_300deg,transparent_360deg)] blur-3xl opacity-60"></div>
        
        <div className="absolute inset-0">
          <FlowParticles />
        </div>

      </div>
      
      <div className="relative z-10">
        <Hero />
        <AboutSummary />
      </div>
      
      <div className="relative z-20">
        <LatestProjects />
        <LatestBlogPosts />
      </div>

    </div>
  );
}