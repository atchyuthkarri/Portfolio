'use client';
import SectionTitle from '@/components/SectionTitle';
import TransitionLink from '@/components/TransitionLink';
import { PROJECTS } from '@/lib/data';
import { cn } from '@/lib/utils';
import { IProject } from '@/types';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import {
    ArrowUpRight,
    ChevronDown,
    ChevronUp,
    ExternalLink,
    LayoutGrid,
    List,
} from 'lucide-react';
import Image from 'next/image';
import React, { useMemo, useRef, useState } from 'react';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Category =
    | 'All'
    | 'Full-Stack & SaaS'
    | 'E-Commerce'
    | 'Architecture & Studio'
    | 'Hospitality & Brand';

const CATEGORIES: Category[] = [
    'All',
    'Full-Stack & SaaS',
    'E-Commerce',
    'Architecture & Studio',
    'Hospitality & Brand',
];

const PROJECT_CATEGORY_MAP: Record<string, Exclude<Category, 'All'>> = {
    'real-time-trading-simulator': 'Full-Stack & SaaS',
    'studio-deny-billing': 'Full-Stack & SaaS',
    'entsorgung-gruppe': 'Full-Stack & SaaS',
    'HLT-Solutions': 'Full-Stack & SaaS',
    Storely: 'E-Commerce',
    'Kwality-Sweets': 'E-Commerce',
    vault26: 'E-Commerce',
    'studio-deny': 'E-Commerce',
    'studio-anvishion': 'Architecture & Studio',
    'studio-luxe': 'Architecture & Studio',
    'archade-architecture': 'Architecture & Studio',
    'yy-interiors': 'Architecture & Studio',
    'the-hole-in-the-wall-cafe': 'Hospitality & Brand',
    'shookets-cafe': 'Hospitality & Brand',
    Juvarya: 'Hospitality & Brand',
};

const getProjectCategory = (slug: string): Exclude<Category, 'All'> =>
    PROJECT_CATEGORY_MAP[slug] ?? 'Full-Stack & SaaS';

const INITIAL_GRID_COUNT = 6;

const ProjectList = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const [activeCategory, setActiveCategory] = useState<Category>('All');
    const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');
    const [showAll, setShowAll] = useState(false);
    const [hoveredProject, setHoveredProject] = useState<IProject | null>(null);
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

    useGSAP(
        () => {
            if (!contentRef.current) return;

            gsap.from(contentRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    end: 'top 40%',
                    scrub: 0.8,
                },
                y: 60,
                opacity: 0,
            });
        },
        { scope: sectionRef },
    );

    const filteredProjects = useMemo(() => {
        if (activeCategory === 'All') return PROJECTS;
        return PROJECTS.filter(
            (project) => getProjectCategory(project.slug) === activeCategory,
        );
    }, [activeCategory]);

    const featuredProject = filteredProjects[0];
    const remainingProjects = filteredProjects.slice(1);

    const visibleGridProjects =
        activeCategory === 'All' && !showAll
            ? remainingProjects.slice(0, INITIAL_GRID_COUNT)
            : remainingProjects;

    const hasMoreToShow =
        activeCategory === 'All' &&
        remainingProjects.length > INITIAL_GRID_COUNT;

    const handleCategoryChange = (category: Category) => {
        setActiveCategory(category);
        setShowAll(false);
    };

    const handleRowMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        setCursorPos({
            x: e.clientX,
            y: e.clientY,
        });
    };

    return (
        <section
            className="pb-section pt-10 relative"
            id="selected-projects"
            ref={sectionRef}
        >
            <div className="container" ref={contentRef}>
                {/* Section Header + Controls */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div>
                        <SectionTitle
                            title="SELECTED PROJECTS"
                            className="mb-3"
                        />
                        <p className="text-muted-foreground text-sm md:text-base max-w-xl">
                            A curated archive of production web applications,
                            real-time engines, and digital brand experiences.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 self-start md:self-auto">
                        {/* Live Counter */}
                        <div className="px-3 py-1.5 rounded-full bg-card/70 border border-border/60 text-xs font-mono text-muted-foreground">
                            <span className="text-primary font-semibold">
                                {filteredProjects.length
                                    .toString()
                                    .padStart(2, '0')}
                            </span>{' '}
                            / {PROJECTS.length.toString().padStart(2, '0')}
                        </div>

                        {/* View Mode Toggle */}
                        <div
                            className="inline-flex items-center p-1 rounded-full bg-card/70 border border-border/60"
                            role="group"
                            aria-label="Project view mode"
                        >
                            <button
                                type="button"
                                onClick={() => setViewMode('grid')}
                                className={cn(
                                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300',
                                    viewMode === 'grid'
                                        ? 'bg-primary text-primary-foreground shadow-sm'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                <LayoutGrid className="w-3.5 h-3.5" />
                                <span>Showcase</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setViewMode('index')}
                                className={cn(
                                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300',
                                    viewMode === 'index'
                                        ? 'bg-primary text-primary-foreground shadow-sm'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                <List className="w-3.5 h-3.5" />
                                <span>Index</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Category Filter Bar */}
                <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-10 border-b border-border/40 no-scrollbar">
                    {CATEGORIES.map((category) => {
                        const isActive = activeCategory === category;
                        const count =
                            category === 'All'
                                ? PROJECTS.length
                                : PROJECTS.filter(
                                      (p) =>
                                          getProjectCategory(p.slug) ===
                                          category,
                                  ).length;

                        return (
                            <button
                                key={category}
                                type="button"
                                onClick={() => handleCategoryChange(category)}
                                className={cn(
                                    'shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs md:text-sm transition-all duration-300 border',
                                    isActive
                                        ? 'bg-primary text-primary-foreground border-primary font-medium shadow-[0_0_24px_-4px_rgba(0,212,255,0.45)]'
                                        : 'bg-card/40 text-muted-foreground border-border/50 hover:text-foreground hover:border-primary/40',
                                )}
                            >
                                <span>{category}</span>
                                <span
                                    className={cn(
                                        'text-[11px] font-mono',
                                        isActive
                                            ? 'text-primary-foreground/80'
                                            : 'text-muted-foreground/70',
                                    )}
                                >
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Showcase Grid View */}
                {viewMode === 'grid' && (
                    <div className="space-y-8 md:space-y-10">
                        {featuredProject && (
                            <ProjectCard
                                key={featuredProject.slug}
                                project={featuredProject}
                                index={0}
                                category={getProjectCategory(
                                    featuredProject.slug,
                                )}
                                variant="featured"
                            />
                        )}

                        {visibleGridProjects.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                                {visibleGridProjects.map((project, idx) => (
                                    <ProjectCard
                                        key={project.slug}
                                        project={project}
                                        index={idx + 1}
                                        category={getProjectCategory(
                                            project.slug,
                                        )}
                                        variant="grid"
                                    />
                                ))}
                            </div>
                        )}

                        {hasMoreToShow && (
                            <div className="flex justify-center pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowAll((prev) => !prev)}
                                    className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-card/70 border border-border/60 hover:border-primary/60 text-sm font-medium text-foreground hover:text-primary transition-all duration-300 hover:shadow-[0_0_25px_-5px_rgba(0,212,255,0.3)]"
                                >
                                    <span>
                                        {showAll
                                            ? 'Show Fewer Projects'
                                            : `Explore All ${PROJECTS.length} Projects (${remainingProjects.length - INITIAL_GRID_COUNT} more)`}
                                    </span>
                                    {showAll ? (
                                        <ChevronUp className="w-4 h-4 text-primary transition-transform group-hover:-translate-y-0.5" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4 text-primary transition-transform group-hover:translate-y-0.5" />
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Editorial Index List View */}
                {viewMode === 'index' && (
                    <div
                        className="relative divide-y divide-border/40 border-y border-border/40"
                        onMouseMove={handleRowMouseMove}
                        onMouseLeave={() => setHoveredProject(null)}
                    >
                        {filteredProjects.map((project, index) => {
                            const formattedIndex = `_${(index + 1)
                                .toString()
                                .padStart(2, '0')}`;
                            const category = getProjectCategory(project.slug);

                            return (
                                <div
                                    key={project.slug}
                                    onMouseEnter={() =>
                                        setHoveredProject(project)
                                    }
                                    className="group relative py-5 md:py-7 px-2 md:px-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-300 hover:bg-card/40 rounded-lg"
                                >
                                    <TransitionLink
                                        href={`/projects/${project.slug}`}
                                        className="flex items-start md:items-center gap-4 md:gap-8 flex-1 min-w-0"
                                    >
                                        <span className="text-xs md:text-sm font-mono text-primary pt-1 md:pt-0 shrink-0">
                                            {formattedIndex}
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-anton tracking-wide text-foreground group-hover:text-primary group-hover:translate-x-2 transition-all duration-300 truncate">
                                                {project.title}
                                            </h3>
                                            <p className="text-xs text-muted-foreground mt-1 md:hidden">
                                                {category} • {project.year}
                                            </p>
                                        </div>
                                    </TransitionLink>

                                    <div className="flex items-center justify-between md:justify-end gap-4 md:gap-8 pl-8 md:pl-0 shrink-0">
                                        <span className="hidden lg:inline-block text-xs font-mono uppercase tracking-wider text-muted-foreground">
                                            {category}
                                        </span>

                                        <div className="hidden sm:flex items-center gap-1.5">
                                            {project.techStack
                                                .slice(0, 2)
                                                .map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-secondary/60 border border-border/40 text-foreground/80"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                        </div>

                                        <span className="hidden md:inline-block text-xs font-mono text-muted-foreground">
                                            {project.year}
                                        </span>

                                        <div className="flex items-center gap-3">
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Visit ${project.title} live site`}
                                                    className="p-2 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </a>
                                            )}
                                            <TransitionLink
                                                href={`/projects/${project.slug}`}
                                                aria-label={`View ${project.title} case study`}
                                                className="p-2 rounded-full border border-border/50 text-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300"
                                            >
                                                <ArrowUpRight className="w-4 h-4" />
                                            </TransitionLink>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Floating Desktop Hover Preview */}
                        {hoveredProject && (
                            <div
                                className="hidden lg:block fixed z-40 pointer-events-none w-[280px] aspect-[16/10] rounded-xl overflow-hidden border border-primary/50 bg-card shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-opacity duration-200"
                                style={{
                                    left: `${cursorPos.x + 28}px`,
                                    top: `${cursorPos.y - 90}px`,
                                }}
                            >
                                <Image
                                    src={hoveredProject.thumbnail}
                                    alt={hoveredProject.title}
                                    fill
                                    sizes="280px"
                                    className="object-cover"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-background via-background/80 to-transparent">
                                    <p className="text-xs font-medium text-foreground truncate">
                                        {hoveredProject.title}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProjectList;
