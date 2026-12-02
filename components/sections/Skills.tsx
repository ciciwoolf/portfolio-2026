import Section from '@/components/ui/Section'
import { Experience } from '@/lib/types'
import experienceData from '@/content/experience.json'

// Date ranges read better with an en dash
const formatDuration = (duration: string) => duration.replace(' - ', ' – ')

export default function Skills() {
  const experiences: Experience[] = experienceData

  return (
    <Section id="skills" className="py-20 bg-background">
      <div className="max-w-[720px] mx-auto px-6 sm:px-6 lg:px-0">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-left mb-12 text-foreground">
          Experience
        </h2>

        <div className="space-y-14">
          {experiences.map((exp) => (
            <article key={exp.id}>
              <h3 className="text-2xl font-bold text-foreground">
                {exp.company}
              </h3>
              <p className="text-foreground-secondary mt-1">
                {exp.role}, {formatDuration(exp.duration)}
                {exp.current && (
                  <span className="text-foreground-muted"> (current)</span>
                )}
              </p>
              <p className="text-foreground-muted">{exp.type}</p>

              {exp.awards && exp.awards.length > 0 && (
                <ul className="mt-3 text-foreground">
                  {exp.awards.map((award) => (
                    <li key={award}>{award}</li>
                  ))}
                </ul>
              )}

              {exp.description && (
                <p className="text-foreground-secondary mt-4">
                  {exp.description}
                </p>
              )}

              {exp.highlights && exp.highlights.length > 0 && (
                <div className="mt-5">
                  <h4 className="font-semibold text-foreground mb-2">
                    Highlights
                  </h4>
                  <ul className="list-disc pl-5 space-y-2 text-foreground-secondary marker:text-foreground-muted">
                    {exp.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-5 text-foreground-muted">
                Tools: {exp.skills.join(', ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
