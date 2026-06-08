'use client';

import { useEffect, useRef, useState } from 'react';

export default function ScrollProgressIndicator() {
  const scrollBarRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // 1️⃣ Wait for hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // 2️⃣ Run logic only AFTER mount
  useEffect(() => {
    if (!mounted || !scrollBarRef.current) return;

    const handleScroll = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const scrollableHeight = scrollHeight - clientHeight;
      const scrollY = window.scrollY;
      const scrollProgress = (scrollY / scrollableHeight) * 100;

      scrollBarRef.current!.style.transform = `translateY(-${
        100 - scrollProgress
      }%)`;
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mounted]);

  // 3️⃣ Don’t render until mounted
  if (!mounted) return null;

  return (
    <div className="fixed top-[50svh] right-[2%] -translate-y-1/2 w-1.5 h-[100px] rounded-full bg-background-light overflow-hidden">
      <div
        ref={scrollBarRef}
        className="w-full bg-primary rounded-full h-full"
      />
    </div>
  );
}
