'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
    const container = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 70%',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up-and-fade', {
                y: 150,
                opacity: 0,
                stagger: 0.05,
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.5,
                },
            });

            tl.to('.slide-up-and-fade', {
                y: -150,
                opacity: 0,
                stagger: 0.02,
            });
        },
        { scope: container },
    );

    return (
        <section className="pb-section" id="about-me">
            <div className="container" ref={container}>
                <h2 className="text-4xl md:text-6xl font-thin mb-20 slide-up-and-fade">
                    I collaborate closely with stakeholders, product, QA, and
                    engineering teams to turn complex business workflows into
                    stable, scalable software.
                </h2>

                <p className="pb-3 border-b text-muted-foreground slide-up-and-fade">
                    This is me.
                </p>

                <div className="grid md:grid-cols-12 mt-9">
                    <div className="md:col-span-5">
                        <p className="text-5xl slide-up-and-fade">
                            Hi, I&apos;m Fernando.
                        </p>
                    </div>
                    <div className="md:col-span-7">
                        <div className="text-lg text-muted-foreground max-w-[450px]">
                            <p className="slide-up-and-fade">
                                My work centers on full-stack feature delivery
                                for internal tools, reporting platforms,
                                healthcare SaaS modules, and cloud-based web
                                applications. I build with C#, .NET, ASP.NET
                                Core, RESTful APIs, Razor, JavaScript, React,
                                Angular, SQL Server, MySQL, and Azure, with a
                                strong focus on secure APIs, data integrity, and
                                maintainable service boundaries.
                            </p>
                            <p className="mt-3 slide-up-and-fade">
                                I care deeply about clean architecture, SOLID
                                principles, practical testing, and delivery
                                habits that make production systems easier to
                                support. Whether I&apos;m optimizing SQL queries,
                                improving UI workflows, integrating third-party
                                APIs, or mentoring through code reviews, I aim
                                to ship software that is reliable, clear, and
                                useful to the teams who depend on it.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
