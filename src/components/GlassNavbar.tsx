'use client';

import { useState, useEffect, useCallback } from 'react';

const GlassNavbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skill', label: 'Skill' },
    { id: 'contact', label: 'Contact' },
  ];

  // Throttle function for better performance
  const throttle = useCallback((func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    let lastExecTime = 0;
    return (...args: any[]) => {
      const currentTime = Date.now();
      if (currentTime - lastExecTime > delay) {
        func(...args);
        lastExecTime = currentTime;
      } else {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          func(...args);
          lastExecTime = Date.now();
        }, delay - (currentTime - lastExecTime));
      }
    };
  }, []);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = throttle(() => {
      setIsScrolled(window.scrollY > 50);
      setIsScrolling(true);

      // Clear scrolling state after scroll ends
      setTimeout(() => setIsScrolling(false), 150);
    }, 16); // ~60fps

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [throttle]);

  // Intersection Observer for active section detection
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Temporarily set active section for immediate feedback
      setActiveSection(sectionId);

      // Calculate offset for better positioning
      const navbarHeight = 100;
      const elementPosition = element.offsetTop - navbarHeight;

      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });

      // Add haptic feedback on mobile
      if ('vibrate' in navigator && isMobile) {
        navigator.vibrate(50);
      }
    }
  };

  return (
    <nav className={`fixed left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 w-full max-w-5xl px-4 sm:px-6 ${isScrolled ? 'top-2 sm:top-4' : 'top-4 sm:top-6'
      } ${isScrolling ? 'scale-95' : 'scale-100'}`}>
      <div className="relative">
        {/* Glass container */}
        <div className={`backdrop-blur-md bg-white/10 border border-white/20 rounded-full shadow-2xl w-full transition-all duration-300 ${isMobile ? 'px-6 py-4' : 'px-12 py-6'
          } ${isScrolled ? 'bg-white/15 border-white/30' : 'bg-white/10 border-white/20'}`}>
          {/* Liquid background effect */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 animate-pulse"></div>
            <div className="absolute inset-0 bg-gradient-to-l from-pink-500/10 via-blue-500/10 to-purple-500/10 animate-pulse delay-1000"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 liquid-bg"></div>
          </div>

          {/* Navigation items */}
          <ul className={`relative flex items-center justify-center ${isMobile ? 'space-x-4' : 'space-x-8 sm:space-x-12 md:space-x-16'
            }`}>
            {navItems.map((item, index) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`relative transition-all duration-300 hover:text-white hover:scale-105 group ${isMobile
                      ? 'px-3 py-2 text-sm font-medium'
                      : 'px-6 py-3 text-lg md:text-xl font-medium'
                    } ${activeSection === item.id
                      ? 'text-white scale-105'
                      : 'text-white/70 hover:text-white'
                    }`}
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {/* Active indicator with enhanced animation */}
                  {activeSection === item.id && (
                    <div className="absolute inset-0 bg-white/20 rounded-full backdrop-blur-sm border border-white/30 animate-pulse">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full animate-spin-slow"></div>
                    </div>
                  )}

                  {/* Hover effect with ripple */}
                  <div className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"></div>

                  {/* Text with enhanced styling */}
                  <span className="relative z-10 font-semibold tracking-wide">
                    {item.label}
                  </span>

                  {/* Underline effect */}
                  <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 ${activeSection === item.id ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}></div>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Enhanced glow effect */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-cyan-500/30 blur-xl opacity-50 animate-pulse transition-all duration-500 ${isScrolled ? 'opacity-70 scale-105' : 'opacity-50 scale-100'
          }`}></div>

        {/* Additional ambient glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-400/20 blur-2xl opacity-30 animate-pulse delay-500"></div>
      </div>
    </nav>
  );
};

export default GlassNavbar;