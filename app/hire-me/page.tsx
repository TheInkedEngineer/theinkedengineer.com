import { Navigation } from "@/components/navigation"
import { EaseIn } from "@/components/animate/EaseIn"
import { Button } from "@/components/ui/button"
import { Title } from "@/components/ui/title"
import { Card } from "@/components/ui/card"
import { typography, spacing } from "@/lib/design-system"
import { cn } from "@/lib/utils"
import skills from "@/json-data/skills.json"
import { WhatIBring } from "@/components/hire/what-i-bring"
import { WorkExperience } from "@/components/hire/work-experience"

export const metadata = {
  title: "Hire Me - Firas | Staff Software Engineer",
  description:
    "Staff Software Engineer building mobile products, developer infrastructure, and AI systems. Agent harnesses, tool integrations, and workflow automation.",
  openGraph: {
    title: "Hire Me - Firas | Staff Software Engineer",
    description:
      "Staff Software Engineer building mobile products, developer infrastructure, and AI systems. Agent harnesses, tool integrations, and workflow automation.",
    url: "https://theinkedengineer.com/hire-me",
  },
  twitter: {
    title: "Hire Me - Firas | Staff Software Engineer",
    description:
      "Staff Software Engineer building mobile products, developer infrastructure, and AI systems. Agent harnesses, tool integrations, and workflow automation.",
  },
}

export default function HirePage() {
  return (
    <div id="hire-me-page" className="min-h-screen bg-brand-pink relative overflow-hidden">
      <Navigation variant="solid" />

      <main className={cn("relative z-10", spacing.pageBottom)}>
        {/* Hero Section */}
        <section className={cn(spacing.container, spacing.section, "text-center") }>
          <EaseIn className={spacing.content}>
            <Title as="h1" align="center" margin="lg" className="leading-none">
              LET'S BUILD SOMETHING
              <br />
              <span className="underline decoration-brand-black decoration-4 underline-offset-8">AMAZING</span>
            </Title>
          </EaseIn>
          <EaseIn delay={100}>
            <p className={cn(typography.subtitle, spacing.reading, "text-brand-black mb-8") }>
              Staff Software Engineer with 10+ years of experience. I build mobile products, developer infrastructure,
              and AI systems that get useful work done. My AI work includes agent harnesses, tool integrations,
              and automations that turn repetitive tasks into workflows people can inspect and control.
            </p>
          </EaseIn>

          <EaseIn delay={200}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                href="mailto:firas@hey.com?subject=Requesting%20Curriculum&body=Hi%20Firas%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20work%20and%20request%20your%20CV."
                variant="primary"
                size="lg"
              >
                Request Curriculum
              </Button>
            </div>
          </EaseIn>
        </section>

        <WorkExperience />

        {/* What I Bring (segmented, JSON-driven) */}
        <WhatIBring content={skills} />

        {/* Call to Action */}
        <section className={cn(spacing.container, spacing.sectionCompact, "text-center") }>
          <EaseIn className={spacing.content}>
            <Card className="hover:border-brand-black hover:shadow-lg transition-colors motion-reduce:transition-none">
              <Title as="h2" align="center">LET’S TALK</Title>
              <p className={cn(typography.subtitle, spacing.reading, "text-brand-black mb-8") }>
                Have a mobile product, an AI feature, or a workflow you'd like to automate?
                Get in touch to talk through the problem and explore how we could work together.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="mailto:firas@hey.com" variant="primary" size="lg">
                  Get In Touch
                </Button>
              </div>
            </Card>
          </EaseIn>
        </section>
      </main>
    </div>
  )
}
