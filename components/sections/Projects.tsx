import Section from "@/components/ui/Section";
import Image from "next/image";
import ArtVideo from "@/components/ui/ArtVideo";
import { Project } from "@/lib/types";
import projectsData from "@/content/projects.json";

function ProjectEntry({ project }: { project: Project }) {
  const mediaHeight = project.featured
    ? "aspect-[4/3] md:aspect-[16/9]"
    : "aspect-[4/3]";

  return (
    <article
      className={
        project.featured
          ? "space-y-3"
          : "space-y-3 md:space-y-0 md:grid md:grid-cols-2 md:gap-10 md:items-center"
      }
    >
      <div
        className={`w-full ${mediaHeight} bg-surface overflow-hidden relative`}
      >
        {project.video ? (
          <ArtVideo
            publicId={project.video.publicId}
            cloudName={project.video.cloudName}
          />
        ) : project.image ? (
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes={
              project.featured
                ? "(min-width: 768px) 1200px, 100vw"
                : "(min-width: 768px) 560px, 100vw"
            }
            className="object-cover object-top"
            unoptimized={project.image.includes("cloudinary")}
          />
        ) : null}
      </div>

      <div className="space-y-3">
        <h3 className="text-2xl font-bold text-foreground pt-2 md:pt-0">
          {project.name}
        </h3>

        <p className="text-foreground-secondary">{project.description}</p>

        <p className="text-sm text-foreground-muted">
          {project.tags.join(", ")}
        </p>

        <div className="flex gap-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link hover:text-link-hover underline underline-offset-4"
            >
              Visit site
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link hover:text-link-hover underline underline-offset-4"
            >
              View on GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const projects: Project[] = projectsData;

  return (
    <Section id="work" className="py-20 bg-background-secondary">
      <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-left mb-12 text-foreground">
          Projects
        </h2>

        {/* Listed in content order; the featured project gets the full-width image */}
        <div className="space-y-16">
          {projects.map((project) => (
            <ProjectEntry key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}
