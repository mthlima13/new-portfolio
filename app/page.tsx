import { SectionContainer } from "@/components/SectionContainer";
import { ProjectCard } from "@/components/ProjectCard";

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-accent/30">
      <main className="animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out">
        {/* Header Section */}
        <SectionContainer className="pt-24 pb-12 md:pt-32">
          <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Matheus Fellipe Fernandes Lima
            </h1>
            <p className="text-xl text-muted max-w-lg leading-relaxed">
              Desenvolvedor Junior apaixonado por criar experiências digitais 
              minimalistas e impactantes. Especializando em Java, Next.js e Node.js.
            </p>
            <div className="flex gap-4 pt-4">
              <a 
                href="mailto:mthlima13@outlook.com" 
                className="px-5 py-2.5 bg-foreground text-background rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                Entre em contato
              </a>
              <a 
                href="https://www.linkedin.com/in/matheus-lima-full/" 
                target="_blank" 
                className="px-5 py-2.5 border border-border rounded-full font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
              >
                LinkedIn
              </a>
              <a 
                href="https://github.com/mthlima13" 
                target="_blank" 
                className="px-5 py-2.5 border border-border rounded-full font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
              >
                GitHub
              </a>
            </div>
          </header>
        </SectionContainer>

        {/* Experience Section */}
        <SectionContainer id="experience" className="py-12">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted mb-8">
            Experiência Profissional
          </h2>
          <div className="space-y-12">
            <div className="relative pl-8 border-l border-border">
              <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-accent" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-2 mb-2">
                <h3 className="text-xl font-medium">------</h3>
                <span className="text-sm text-muted font-mono">------</span>
              </div>
              <p className="text-muted leading-relaxed">
                ------
              </p>
            </div>
            
            <div className="relative pl-8 border-l border-border">
              <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-border" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-2 mb-2">
                <h3 className="text-xl font-medium">-----------</h3>
                <span className="text-sm text-muted font-mono">--------</span>
              </div>
              <p className="text-muted leading-relaxed">
                ----------- 
              </p>
            </div>
          </div>
        </SectionContainer>

        {/* Projects Section */}
        <SectionContainer id="projects" className="py-12">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted mb-8">
            Projetos em Destaque
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProjectCard 
              title=""
              description=""
              tags={[""]}
              link="#"
            />
            <ProjectCard 
              title=""
              description=""
              tags={[""]}
              link="#"
            />
          </div>
        </SectionContainer>

        {/* Skills Section */}
        <SectionContainer id="skills" className="py-12 pb-24 md:pb-32">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted mb-8">
            Habilidades & Tecnologias
          </h2>
          <div className="flex flex-wrap gap-3">
            {["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL", "AWS", "Git"].map((skill) => (
              <span 
                key={skill}
                className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:border-accent hover:text-accent transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </SectionContainer>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        <p>© {new Date().getFullYear()} • Construído com Next.js & Tailwind 4</p>
      </footer>
    </div>
  );
}
