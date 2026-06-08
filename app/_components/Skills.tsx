'use client';

import SectionTitle from '@/components/SectionTitle';
import { MY_STACK } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import React, { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Skills = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const slideUpEl =
        containerRef.current?.querySelectorAll('.slide-up');

      if (!slideUpEl?.length) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 80%',
          scrub: 0.5,
        },
      });

      tl.from(slideUpEl, {
        opacity: 0,
        y: 40,
        ease: 'none',
        stagger: 0.4,
      });
    },
    { scope: containerRef }
  );

  useGSAP(
    () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'bottom 50%',
          end: 'bottom 10%',
          scrub: 1,
        },
      }).to(containerRef.current, {
        y: -150,
        opacity: 0,
      });
    },
    { scope: containerRef }
  );

  return (
    <section id="my-stack" ref={containerRef}>
      <div className="container">
        <SectionTitle title="My Stack" />

        <div className="space-y-20">
          {Object.entries(MY_STACK).map(([key, value]) => (
            <div className="grid sm:grid-cols-12" key={key}>
              <div className="sm:col-span-5">
                <p className="slide-up text-5xl font-anton uppercase text-muted-foreground">
                  {key}
                </p>
              </div>

              <div className="sm:col-span-7 flex flex-wrap gap-x-11 gap-y-9">
                {value.map((item) => (
                  <div
                    key={item.name}
                    className="slide-up flex items-center gap-3.5"
                  >
                    {/* <Image
                      src={item.icon}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="h-10 w-10"
                    /> */}
                    {item.icon.endsWith(".svg") ? (
                        <Image
                          src={item.icon}
                          alt={item.name}
                          width={40}
                          height={40}
                          className="h-10 w-10"
                        />
                      ) : (
                        <Image
                          src={item.icon}
                          alt={item.name}
                          width={40} 
                          height={40}
                          className="h-10 w-10"
                          unoptimized
                        />
                      )}
                    <span className="text-2xl capitalize">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
