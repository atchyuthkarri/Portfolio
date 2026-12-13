'use client';
import TransitionLink from '@/components/TransitionLink';
import { IProject } from '@/types';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import Image from 'next/image';

interface Props {
    project: IProject;
    index: number;
    category?: string;
    variant?: 'featured' | 'grid';
}

const ProjectCard = ({
    project,
    index,
    category,
    variant = 'grid',
}: Props) => {
    const formattedIndex = `_${(index + 1).toString().padStart(2, '0')}`;

    if (variant === 'featured') {
        return (
            <article className="group relative rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-[0_24px_60px_-15px_rgba(0,212,255,0.14)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Media Side */}
                    <TransitionLink
                        href={`/projects/${project.slug}`}
                        className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-background-light block"
                    >
                        <Image
                            src={project.thumbnail}
                            alt={project.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 60vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-card/40" />

                        {/* Top Badges */}
                        <div className="absolute top-4 left-4 flex items-center gap-2">
                            <span className="px-2.5 py-1 text-xs font-mono tracking-wider rounded-full bg-background/80 backdrop-blur-md border border-border/60 text-primary">
                                {formattedIndex}
                            </span>
                            {category && (
                                <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-background/80 backdrop-blur-md border border-border/60 text-foreground/90">
                                    {category}
                                </span>
                            )}
                        </div>
                    </TransitionLink>

                    {/* Content Side */}
                    <div className="lg:col-span-5 p-6 md:p-8 lg:p-10 flex flex-col justify-between gap-6">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-primary">
                                <span>Featured Spotlight</span>
                                <span className="text-muted-foreground">
                                    {project.year}
                                </span>
                            </div>

                            <TransitionLink
                                href={`/projects/${project.slug}`}
                                className="block"
                            >
                                <h3 className="text-2xl md:text-3xl lg:text-4xl font-anton leading-[1.08] tracking-wide text-foreground group-hover:text-primary transition-colors duration-300">
                                    {project.title}
                                </h3>
                            </TransitionLink>

                            <p className="text-sm md:text-base text-muted-foreground leading-relaxed line-clamp-3">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 pt-1">
                                {project.techStack.slice(0, 5).map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs px-2.5 py-1 rounded-full bg-secondary/70 border border-border/50 text-foreground/85"
                                    >
                                        {tech}
                                    </span>
                                ))}
                                {project.techStack.length > 5 && (
                                    <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary">
                                        +{project.techStack.length - 5}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-5 border-t border-border/40 flex items-center justify-between gap-4">
                            <TransitionLink
                                href={`/projects/${project.slug}`}
                                className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                            >
                                <span>Explore Case Study</span>
                                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-primary" />
                            </TransitionLink>

                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                                >
                                    <span>Live Site</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </article>
        );
    }

    return (
        <article className="group relative flex flex-col rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_50px_-15px_rgba(0,212,255,0.14)]">
            {/* Thumbnail */}
            <TransitionLink
                href={`/projects/${project.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-background-light block"
            >
                <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-80" />

                {/* Top Overlay Badges */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 text-xs font-mono rounded-full bg-background/80 backdrop-blur-md border border-border/60 text-primary">
                        {formattedIndex}
                    </span>
                    <span className="px-2.5 py-0.5 text-xs font-mono rounded-full bg-background/80 backdrop-blur-md border border-border/60 text-muted-foreground">
                        {project.year}
                    </span>
                </div>
            </TransitionLink>

            {/* Body */}
            <div className="p-5 md:p-6 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-2.5">
                    {category && (
                        <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-primary/90">
                            {category}
                        </span>
                    )}

                    <TransitionLink
                        href={`/projects/${project.slug}`}
                        className="block"
                    >
                        <h3 className="text-xl md:text-2xl font-anton leading-tight tracking-wide text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
                            {project.title}
                        </h3>
                    </TransitionLink>

                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {project.description}
                    </p>
                </div>

                <div className="space-y-4">
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 3).map((tech) => (
                            <span
                                key={tech}
                                className="text-[11px] px-2.5 py-0.5 rounded-full bg-secondary/70 border border-border/40 text-foreground/80"
                            >
                                {tech}
                            </span>
                        ))}
                        {project.techStack.length > 3 && (
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-primary">
                                +{project.techStack.length - 3}
                            </span>
                        )}
                    </div>

                    {/* Footer Links */}
                    <div className="pt-3.5 border-t border-border/40 flex items-center justify-between">
                        <TransitionLink
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-foreground/90 hover:text-primary transition-colors"
                        >
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </TransitionLink>

                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${project.title} live site`}
                                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                                <span>Live</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;
