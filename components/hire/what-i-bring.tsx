"use client"

import { useState, useMemo } from "react"
import { SegmentedSwitch } from "@/components/segmented-switch"
import { EaseIn } from "@/components/animate/EaseIn"
import { Card } from "@/components/ui/card"
import { Title } from "@/components/ui/title"
import { spacing, typography } from "@/lib/design-system"
import { cn } from "@/lib/utils"

type SkillItem = { title: string; desc: string }
type SkillsContent = {
  companies: SkillItem[]
  freelance: SkillItem[]
  startups: SkillItem[]
}

const TABS = [
  { id: "companies", label: "Companies" },
  { id: "freelance", label: "Freelance" },
  { id: "startups", label: "Startups" },
] as const

type TabId = typeof TABS[number]["id"]

export function WhatIBring({ content }: { content: SkillsContent }) {
  const [activeTab, setActiveTab] = useState<TabId>("companies")

  const options = useMemo(() => TABS.map(({ id, label }) => ({ value: id, label })), [])
  const items = content[activeTab]

  return (
    <section className={cn(spacing.container, spacing.sectionCompact)}>
      <div className={spacing.content}>
        {/* Header */}
        <EaseIn>
          <Title as="h2" align="center" margin="lg">WHAT I BRING</Title>
        </EaseIn>

        {/* Intro */}
        <EaseIn>
          <div className="text-center mb-8">
            <p className={cn(typography.subtitle, spacing.reading, "text-brand-black") }>
              I connect AI agents to the tools and context they need, automate recurring work, and build
              the mobile and web products around them. That includes AI-assisted alert triage and tools
              and documentation that help engineers and coding agents work with complex systems.
            </p>
          </div>
        </EaseIn>

        {/* Segmented Control */}
        <EaseIn delay={100}>
          <div className="flex justify-center mb-8">
            <SegmentedSwitch variant="solid" options={options} value={activeTab} onChange={(v) => setActiveTab(v as TabId)} />
          </div>
        </EaseIn>

        {/* Dynamic Content Card */}
        <EaseIn delay={150}>
          <Card className="bg-brand-black text-brand-yellow hover:border-brand-black hover:shadow-lg transition-colors motion-reduce:transition-none">
            <div className="p-0">
              <Title
                as="h3"
                variant="card"
                align="center"
                className="mb-8 text-brand-yellow"
              >
                For {TABS.find((t) => t.id === activeTab)?.label}
              </Title>
              <div className="grid md:grid-cols-2 gap-6">
                {items.map((item, index) => (
                  <div key={`${activeTab}-${index}`}>
                    <Title as="h4" margin="sm" className="text-brand-yellow">{item.title}</Title>
                    <p className={cn(typography.body, "text-brand-yellow/70")}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </EaseIn>
      </div>
    </section>
  )
}

