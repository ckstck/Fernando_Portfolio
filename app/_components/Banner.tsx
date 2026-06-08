'use client';

import React, { useRef } from 'react';
import ArrowAnimation from '@/components/ArrowAnimation';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'bottom 70%',
          end: 'bottom 10%',
          scrub: 1,
        },
      });

      tl.fromTo(
        '.slide-up-and-fade',
        { y: 0, opacity: 1 },
        { y: -150, opacity: 0, stagger: 0.02 }
      );
    },
    { scope: containerRef }
  );

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      const response = await fetch('/Resume.pdf');
      if (!response.ok) {
        throw new Error('Failed to fetch resume');
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Resume.pdf';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading resume:', error);
      // Fallback to direct link if fetch fails
      window.open('/Resume.pdf', '_blank');
    }
  };

  return (
    <section id="banner" className="relative overflow-hidden">
      <ArrowAnimation />

      <div
        ref={containerRef}
        className="container h-[100svh] min-h-[530px] flex justify-between items-center max-md:flex-col max-md:pb-10"
      >
        {/* LEFT CONTENT */}
        <div className="max-md:grow flex flex-col justify-center items-start max-w-[544px]">
          <h1 className="banner-title slide-up-and-fade leading-[.95] text-6xl sm:text-[80px] font-anton">
            <span className="text-primary">Senior Full Stack</span>
            <br />
            <span className="ml-4">DEVELOPER</span>
          </h1>

          <p className="banner-description slide-up-and-fade mt-6 text-lg text-muted-foreground">
            Hi! I&apos;m{' '}
            <span className="font-medium text-foreground">Fernando</span>, a
            senior full-stack developer with 7+ years of experience building
            internal tools, reporting platforms, and cloud-based web applications.
          </p>
        
          {/* GLASSMORPHISM RESUME BUTTON */}
          <a
            href="/Resume.pdf"
            onClick={handleDownload}
            tabIndex={0}
            className={`
              mt-8 group relative inline-flex items-center gap-3
              px-8 py-3 rounded-xl
              bg-white/10 backdrop-blur-lg
              border border-blue-500/30 shadow-xl
              hover:bg-white/20 hover:border-blue-600/50
              transition-all duration-300
              focus:outline-none focus:ring-2 focus:ring-blue-400/70 focus:ring-offset-2
              text-white font-semibold text-lg tracking-wide overflow-hidden
            `}
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            {/* Glow */}
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-1.5 z-0 rounded-2xl bg-gradient-to-r from-blue-500 via-fuchsia-500 to-cyan-400 opacity-40 blur-xl group-hover:opacity-60 transition"
            />

            <span className="relative z-10 flex items-center gap-3">
              <span className="bg-gradient-to-r from-blue-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent font-bold">
                Download Resume
              </span>

              <svg
                className="w-5 h-5 text-blue-400 transition-transform duration-200 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v12" />
                <path d="M18 13l-6 6-6-6" />
              </svg>
            </span>

            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-xl border border-white/10"
            />
          </a>
        </div>

        {/* STATS */}
        <div className="md:absolute bottom-[10%] right-[4%] flex md:flex-col gap-4 md:gap-8 text-center md:text-right">
          <div className="slide-up-and-fade">
            <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
              7+
            </h5>
            <p className="text-muted-foreground">Years of Experience</p>
          </div>

          <div className="slide-up-and-fade">
            <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
              20+
            </h5>
            <p className="text-muted-foreground">Completed Projects</p>
          </div>

          <div className="slide-up-and-fade">
            <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
              25K+
            </h5>
            <p className="text-muted-foreground">Hours Worked</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
