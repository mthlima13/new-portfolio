import React from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  link?: string;
  tags?: string[];
}

export const ProjectCard = ({ title, description, link, tags }: ProjectCardProps) => {
  return (
    <div className="group relative border border-border rounded-xl p-5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-all">
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-muted text-sm mb-4 leading-relaxed">
        {description}
      </p>
      {tags && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span 
              key={tag} 
              className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      {link && (
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1"
        >
          Ver projeto
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="">
            <path d="M3.5 3H8.5V8M8.5 3L3.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      )}
    </div>
  );
};
