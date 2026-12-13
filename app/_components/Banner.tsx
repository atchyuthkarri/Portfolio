'use client';
import ArrowAnimation from '@/components/ArrowAnimation';
import Button from '@/components/Button';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Download, FileText } from 'lucide-react';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    // move the content a little up on scroll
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
                { y: 0 },
                { y: -150, opacity: 0, stagger: 0.02 },
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="relative overflow-hidden" id="banner">
            <ArrowAnimation />
            <div
                className="container h-[100svh] min-h-[530px] max-md:pb-10 flex justify-between items-center max-md:flex-col"
                ref={containerRef}
            >
                <div className="max-md:grow max-md:flex flex-col justify-center items-start max-w-[544px]">
                    <h1 className="banner-title slide-up-and-fade leading-[.95] text-6xl sm:text-[80px] font-anton">
                        <span className="text-primary">FULLSTACK</span>
                        <br /> <span className="ml-4">DEVELOPER</span>
                    </h1>
                    <p className="banner-description slide-up-and-fade mt-6 text-lg text-muted-foreground">
                        Hi! I&apos;m{' '}
                        <span className="font-medium text-foreground">
                            Atchyuth Karri
                        </span>
                        , an Applied AI Engineer &amp; Full-Stack Developer
                        building LangChain NLP pipelines, AI-integrated products,
                        and 20+ shipped commercial applications across India,
                        Sweden, and the UK.
                    </p>
                    <div className="mt-9 flex flex-wrap items-center gap-3.5 banner-button slide-up-and-fade">
                        <Button
                            as="link"
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://www.linkedin.com/in/atchyuth-karri-4b437b271/"
                            variant="primary"
                        >
                            Hire Me
                        </Button>

                        <a
                            href="/AtchiyyaNaiduKarri_CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-12 px-6 inline-flex items-center gap-2.5 text-lg uppercase font-anton tracking-widest border border-primary/50 bg-card/60 backdrop-blur-sm text-foreground hover:border-primary hover:text-primary transition-colors duration-300"
                        >
                            <FileText className="w-4 h-4 text-primary" />
                            <span>View Resume</span>
                        </a>

                        <a
                            href="/AtchiyyaNaiduKarri_CV.pdf"
                            download="AtchiyyaNaiduKarri_CV.pdf"
                            aria-label="Download Resume PDF"
                            title="Download Resume PDF"
                            className="h-12 w-12 inline-flex items-center justify-center border border-border/70 bg-card/40 text-muted-foreground hover:border-primary hover:text-primary transition-colors duration-300"
                        >
                            <Download className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                <div className="md:absolute bottom-[10%] right-[4%] flex md:flex-col gap-4 md:gap-8 text-center md:text-right">
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            2+
                        </h5>
                        <p className="text-muted-foreground">
                            Years of Experience
                        </p>
                    </div>
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            20+
                        </h5>
                        <p className="text-muted-foreground">
                            Shipped Products
                        </p>
                    </div>
                    <div className="slide-up-and-fade">
                        <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                            10K+
                        </h5>
                        <p className="text-muted-foreground">Hours Worked</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
