'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

gsap.registerPlugin(useGSAP);

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // 1️⃣ Wait for hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // 2️⃣ Run GSAP AFTER mount
  useGSAP(
    () => {
      if (!mounted || !preloaderRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        onComplete, // ✅ notify parent
      });

      tl.to('.name-text span', {
        y: 0,
        stagger: 0.05,
        duration: 0.2,
      });

      tl.to('.preloader-item', {
        delay: 1,
        y: '100%',
        duration: 0.5,
        stagger: 0.1,
      })
        .to('.name-text span', { autoAlpha: 0 }, '<0.5')
        .to(
          preloaderRef.current,
          {
            autoAlpha: 0,
          },
          '<1'
        );
    },
    { scope: preloaderRef, dependencies: [mounted] }
  );

  // 3️⃣ Don’t render until mounted
  if (!mounted) return null;

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[6] flex"
    >
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="preloader-item h-full w-[10%] bg-black"
        />
      ))}

      <p className="name-text flex text-[20vw] lg:text-[200px] font-anton absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none overflow-hidden">
        {'FERNANDO'.split('').map((l, i) => (
          <span
            key={`${l}-${i}`}
            className="inline-block translate-y-full"
          >
            {l}
          </span>
        ))}
      </p>
    </div>
  );
}
