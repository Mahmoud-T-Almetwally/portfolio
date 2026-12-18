import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { IoIosRocket as Rocket } from "react-icons/io";
import { RiGraduationCapFill as GraduationCap } from "react-icons/ri";
import { LuBriefcaseBusiness as Briefcase } from "react-icons/lu";

const timelineEvents = [
  { id: 1, title: 'MSc in Computer Science — AI', description: 'Pursuing a Master\'s degree in Computer Science (Artificial Intelligence specialization) at Mansoura University.', icon: GraduationCap },
  { id: 2, title: 'Open to Work.', description: 'Currently looking for a Junior Machine Learning engineering position.', icon: Briefcase },
  { id: 3, title: 'BSc in Computer Science', description: 'Graduated with Honors.', icon: GraduationCap },
  { id: 4, title: 'Machine Learning Engineer', description: 'Developed scalable web apps using React, Python + Django, and AWS.', icon: Briefcase },
  { id: 5, title: 'Machine Learning Engineer Intern', description: 'Wrote unit tests and built core UI components for enterprise software.', icon: Rocket },
];

export default function AboutSummary() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastInteractionTime = useRef<number>(0);
  const touchStartY = useRef<number>(0);

  const ITEM_HEIGHT = 120;
  const VISIBLE_ITEMS = 3;
  const MAX_INDEX = Math.max(0, timelineEvents.length - VISIBLE_ITEMS);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      const isScrollingDown = e.deltaY > 0;
      const isScrollingUp = e.deltaY < 0;

      if ((isScrollingDown && activeIndex >= MAX_INDEX) || (isScrollingUp && activeIndex <= 0)) {
        return; 
      }

      e.preventDefault();
      
      const now = Date.now();
      if (now - lastInteractionTime.current < 500) return; 

      if (isScrollingDown) {
        setActiveIndex(prev => prev + 1);
        lastInteractionTime.current = now;
      } else if (isScrollingUp) {
        setActiveIndex(prev => prev - 1);
        lastInteractionTime.current = now;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touchEndY = e.touches[0].clientY;
      const deltaY = touchStartY.current - touchEndY;
      
      const isScrollingDown = deltaY > 0;
      const isScrollingUp = deltaY < 0;

      if ((isScrollingDown && activeIndex >= MAX_INDEX) || (isScrollingUp && activeIndex <= 0)) {
        return; 
      }
      e.preventDefault();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY.current - touchEndY;
      
      const now = Date.now();
      if (now - lastInteractionTime.current < 500) return;

      if (Math.abs(deltaY) > 30) {
        if (deltaY > 0 && activeIndex < MAX_INDEX) {
          setActiveIndex(prev => prev + 1);
          lastInteractionTime.current = now;
        } else if (deltaY < 0 && activeIndex > 0) {
          setActiveIndex(prev => prev - 1);
          lastInteractionTime.current = now;
        }
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [activeIndex, MAX_INDEX]);

  return (
    <section className="relative z-10 w-full">
      
      <div 
        className="absolute inset-0 z-0 bg-slate-bg/30 backdrop-blur-md pointer-events-none"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
          maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-center">
            <h2 className="text-3xl font-bold border-b border-slate-border pb-4">About Me</h2>
            <p className="text-lg text-slate-300 leading-relaxed drop-shadow-md">
              I'm an AI Engineer and Software Developer passionate about bridging the gap between complex AI models and scalable, user-friendly software. I specialize in building end-to-end machine learning pipelines, deploying LLMs, and crafting the web interfaces that bring them to life.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed drop-shadow-md">
              When I'm not training models, I'm exploring modern web architectures to ensure my applications are as fast as they are intelligent.
            </p>
            <Link to="/about" className="inline-block text-accent hover:text-accent-hover transition-colors font-medium pt-2 drop-shadow-md">
              Read more about my journey & experience →
            </Link>
          </div>

          <div className="lg:col-span-5">
            {/* NEW MOBILE WRAPPER: Constrains width and centers the block on mobile */}
            <div className="max-w-[320px] sm:max-w-sm mx-auto lg:max-w-none lg:mx-0">
              
              {/* FIXED: Changed pl-[22px] to lg:pl-[22px] */}
              <h3 className="text-xl font-bold mb-8 text-center lg:text-left lg:pl-[22px]">Timeline</h3>
              
              <div 
                ref={containerRef}
                className="relative w-full h-[360px] overflow-hidden"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
                  maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
                }}
              >
                <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-slate-border z-0" />

                <div 
                  className="absolute top-0 left-0 w-full transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] z-10"
                  style={{ transform: `translateY(-${activeIndex * ITEM_HEIGHT}px)` }}
                >
                  {timelineEvents.map((event) => (
                    <div 
                      key={event.id} 
                      className="relative w-full pl-14 pr-4 flex flex-col justify-center"
                      style={{ height: `${ITEM_HEIGHT}px` }}
                    >
                      <div className="absolute left-[4px] top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-bg border-2 border-accent flex items-center justify-center z-20">
                        <event.icon className="text-accent" size={14} />
                      </div>
                      <h4 className="text-lg font-semibold text-slate-100 leading-tight drop-shadow-md">{event.title}</h4>
                      <p className="text-sm text-slate-400 mt-2 line-clamp-2 drop-shadow-md">{event.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FIXED: Changed pl-[22px] to lg:pl-[22px] */}
              <div className="text-center lg:text-left mt-6 lg:pl-[22px]">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest flex items-center justify-center lg:justify-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-slate-500 animate-pulse"></span>
                  Scroll to explore
                </span>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}