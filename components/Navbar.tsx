'use client';

import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
// import { MoveUpRight } from 'lucide-react';
import dynamic from "next/dynamic";
const MoveUpRight = dynamic(
  () => import("lucide-react").then((m) => m.MoveUpRight),
  { ssr: false }
);

import { useRouter } from 'next/navigation';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';



const COLORS = [
  'bg-yellow-500 text-black',
  'bg-blue-500 text-white',
  'bg-teal-500 text-black',
  'bg-indigo-500 text-white',
];

const MENU_LINKS = [
  { name: 'Home', url: '/' },
  { name: 'About Me', url: '/#about-me' },
  { name: 'Experience', url: '/#my-experience' },
  { name: 'Education', url: '/#my-education' },
  { name: 'Projects', url: '/#selected-projects' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
    const [hydrated, setHydrated] = useState(false);
    useEffect(() => {
    setHydrated(true);
    }, []);


  return (
    <>
      {/* Toggle Button */}
      <div className="sticky top-0 z-[4]">
        <button
          aria-label="Toggle menu"
          className="group size-12 absolute top-5 right-5 md:right-10 z-[4]"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span
            className={cn(
              'inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 -translate-y-[5px]',
              {
                'rotate-45 -translate-y-1/2': isMenuOpen,
                'md:group-hover:rotate-12': !isMenuOpen,
              }
            )}
          />
          <span
            className={cn(
              'inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 translate-y-[5px]',
              {
                '-rotate-45 -translate-y-1/2': isMenuOpen,
                'md:group-hover:-rotate-12': !isMenuOpen,
              }
            )}
          />
        </button>
      </div>

      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-[2] bg-black/70 transition-opacity duration-200',
           hydrated && {
                'opacity-0 pointer-events-none': !isMenuOpen,
                'opacity-100': isMenuOpen,
            }
        )}
        onClick={() => setIsMenuOpen(false)}
      >
    </div>

      {/* Slide Menu */}
      <aside
        className={cn(
          'fixed top-0 right-0 z-[3] h-[100dvh] w-[500px] max-w-[calc(100vw-3rem)]',
          'translate-x-full transition-transform duration-700',
          'flex flex-col justify-center py-10 overflow-hidden',
          { 'translate-x-0': isMenuOpen }
        )}
      >
        {/* Background Bubble */}
        <div
          className={cn(
            'absolute inset-0 scale-150 translate-x-1/2 rounded-[50%] bg-background-light transition-transform duration-700 delay-150 z-[-1]',
            { 'translate-x-0': isMenuOpen }
          )}
        />

        {/* Content */}
        <div className="grow flex items-center w-full max-w-[300px] mx-8 sm:mx-auto">
          <div className="flex gap-10 lg:justify-between max-lg:flex-col w-full">
            {/* Social */}
            <div className="max-lg:order-2">
              <p className="text-muted-foreground mb-6">SOCIAL</p>
              <ul className="space-y-3">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-lg capitalize hover:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Menu */}
            <div>
              <p className="text-muted-foreground mb-6">MENU</p>
              <ul className="space-y-3">
                {MENU_LINKS.map((link, idx) => (
                  <li key={`${link.name}-${idx}`}>
                    <button
                      onClick={() => {
                        router.push(link.url);
                        setIsMenuOpen(false);
                      }}
                      className="group text-xl flex items-center gap-3"
                    >
                      <span
                        className={cn(
                          'size-3.5 bg-white/20 rounded-full flex items-center justify-center transition-all group-hover:scale-[200%]',
                          COLORS[idx % COLORS.length]
                        )}
                      >
                        <MoveUpRight
                          size={8}
                          className="scale-0 group-hover:scale-100 transition-all"
                        />
                      </span>
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="w-full max-w-[300px] mx-8 sm:mx-auto">
          <p className="text-muted-foreground mb-4">GET IN TOUCH</p>
          <a
            href={`mailto:${GENERAL_INFO.email}`}
            className="hover:underline"
          >
            {GENERAL_INFO.email}
          </a>
        </div>
      </aside>
    </>
  );
};

// export default Navbar;
export default dynamic(() => Promise.resolve(Navbar), { ssr: false });

