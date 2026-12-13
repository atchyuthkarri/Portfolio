'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_STACK, StackItem } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { Bot, Code2, Cpu, Globe, Terminal } from 'lucide-react';
import Image from 'next/image';
import React, { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FallbackIcon = ({
    type,
}: {
    type?: StackItem['categoryIcon'];
}) => {
    const iconProps = { className: 'w-5 h-5 text-primary' };

    switch (type) {
        case 'ai':
            return <Bot {...iconProps} />;
        case 'code':
            return <Code2 {...iconProps} />;
        case 'web':
            return <Globe {...iconProps} />;
        case 'devops':
            return <Terminal {...iconProps} />;
        case 'tools':
        default:
            return <Cpu {...iconProps} />;
    }
};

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

            tl.from('.slide-up', {
                opacity: 0,
                y: 40,
                ease: 'none',
                stagger: 0.25,
            });
        },
        { scope: containerRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.to(containerRef.current, {
                y: -150,
                opacity: 0,
            });
        },
        { scope: containerRef },
    );

    return (
        <section id="my-stack" ref={containerRef}>
            <div className="container">
                <SectionTitle title="My Stack" />

                <div className="space-y-20">
                    {Object.entries(MY_STACK).map(([key, value]) => (
                        <div className="grid sm:grid-cols-12 gap-y-6" key={key}>
                            <div className="sm:col-span-5">
                                <p className="slide-up text-4xl md:text-5xl font-anton leading-none text-muted-foreground uppercase">
                                    {key}
                                </p>
                            </div>

                            <div className="sm:col-span-7 flex gap-x-9 gap-y-7 flex-wrap">
                                {value.map((item) => (
                                    <div
                                        className="slide-up flex gap-3.5 items-center leading-none"
                                        key={`${key}-${item.name}`}
                                    >
                                        {item.icon ? (
                                            <div className="w-10 h-10 flex items-center justify-center shrink-0">
                                                <Image
                                                    src={item.icon}
                                                    alt={item.name}
                                                    width={40}
                                                    height={40}
                                                    className="max-h-10 w-auto object-contain"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                                                <FallbackIcon
                                                    type={item.categoryIcon}
                                                />
                                            </div>
                                        )}
                                        <span className="text-xl md:text-2xl">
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
