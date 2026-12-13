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
                    I bridge Applied AI and Full-Stack Engineering, turning
                    complex requirements into production NLP pipelines,
                    AI-integrated products, and scalable web applications.
                </h2>

                <p className="pb-3 border-b text-muted-foreground slide-up-and-fade">
                    This is me.
                </p>

                <div className="grid md:grid-cols-12 mt-9">
                    <div className="md:col-span-5">
                        <p className="text-5xl slide-up-and-fade">
                            Hi, I&apos;m Atchyuth.
                        </p>
                        <p className="mt-3 text-sm font-mono uppercase tracking-wider text-primary slide-up-and-fade">
                            London, UK • MSc AI &amp; Robotics
                        </p>
                    </div>
                    <div className="md:col-span-7">
                        <div className="text-lg text-muted-foreground max-w-[520px]">
                            <p className="slide-up-and-fade">
                                I&apos;m an Applied AI Engineer and Full-Stack
                                Developer based in London, UK, with an
                                incoming MSc in Artificial Intelligence &amp;
                                Robotics at the University of Hertfordshire. I
                                specialize in owning the technical lifecycle
                                end to end, from architecture and scoping to
                                production handover.
                            </p>
                            <p className="mt-4 slide-up-and-fade">
                                Across 20+ commercial launches for clients in
                                India, Sweden, and the UK, as well as
                                engineering roles at Have Life Technologies and
                                IIT (ISM) Dhanbad, I&apos;ve built LangChain
                                pipelines processing 1,000+ PDFs, AI-powered
                                e-commerce chatbots, and high-throughput React,
                                Next.js, Node.js, and PostgreSQL systems.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
