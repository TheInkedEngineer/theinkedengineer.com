import Image from "next/image"
import { EaseIn } from "@/components/animate/EaseIn"
import { Title } from "@/components/ui/title"
import { spacing } from "@/lib/design-system"
import { cn } from "@/lib/utils"
import experience from "@/json-data/experience.json"

export function WorkExperience() {
  return (
    <section id="experience" aria-label="Where I’ve worked" className={cn(spacing.container, spacing.sectionCompact)}>
      <EaseIn className={spacing.content}>
        <Title as="h2" align="center" margin="xl">WHERE I’VE WORKED</Title>
        <ul className="flex flex-wrap justify-center gap-y-8 md:gap-y-10">
          {experience.map((job) => (
            <li
              key={job.company}
              className="flex w-1/2 min-w-0 justify-center px-4 sm:w-1/3 lg:w-1/4"
            >
              <a
                href={job.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${job.company} website (opens in a new tab)`}
                className="inline-flex min-h-12 max-w-full items-center justify-center rounded-sm transition-opacity duration-300 hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-black motion-reduce:transition-none"
              >
                <Image
                  src={job.logo}
                  alt=""
                  width={160}
                  height={40}
                  className={cn("w-40 max-w-full object-contain", job.logoLayout === "stacked" ? "h-16" : "h-10", job.logoTreatment === "grayscale" ? "grayscale" : "brightness-0")}
                />
              </a>
            </li>
          ))}
        </ul>
      </EaseIn>
    </section>
  )
}
