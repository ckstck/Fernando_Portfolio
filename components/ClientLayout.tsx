'use client';

import { useState } from 'react';
import { ReactLenis } from 'lenis/react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import Preloader from '@/components/Preloader';
import ScrollProgressIndicator from '@/components/ScrollProgressIndicator';
import ParticleBackground from '@/components/ParticleBackground';
import StickyEmail from '@/app/_components/StickyEmail';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.4 }}>
      <Navbar />
      <main>{children}</main>

      {/* Footer only AFTER preload */}
      {preloaderDone && <Footer />}

      <CustomCursor />
      <ScrollProgressIndicator />
      <ParticleBackground />
      <StickyEmail />

      <Preloader onComplete={() => setPreloaderDone(true)} />
    </ReactLenis>
  );
}
