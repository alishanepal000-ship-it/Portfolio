import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
    Wrench,
    Terminal,
    MousePointerClick,
    Code2,
} from 'lucide-react'

import { skills } from '../data/skills'
import type { SkillCategory } from '../data/skills'

type Category = 'All' | SkillCategory

const categories: Category[] = [
    'All',
    'Frontend',
    'Languages',
    'Database',
    'Tools',
    'Networking',
]

export default function Skills() {
    const [category, setCategory] = useState<Category>('All')
    const [selectedId, setSelectedId] = useState<string>('react')

    const reduceMotion = useReducedMotion()

    // Filter skills by category
    const filteredSkills = skills.filter(
        (skill) =>
            category === 'All' || skill.category === category
    )

    // Find the selected skill
    const selectedSkill =
        filteredSkills.find((skill) => skill.id === selectedId) ??
        filteredSkills[0] ??
        skills[0]

    return (
        <section
            id="skills"
            className="relative scroll-mt-[4.5rem] overflow-hidden border-t border-white/10 py-8 lg:min-h-[calc(100svh-4.5rem)]"
        >
            {/* Background glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-primary/10 blur-[120px]"
            />

            <div className="relative mx-auto max-w-7xl px-6">

                {/* Section heading */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: reduceMotion ? 0 : 0.5 }}
                >

                    <div className="mb-3 flex items-center gap-2 font-mono text-sm text-secondary">
                        <Wrench size={18} />
                        My technical inventory
                    </div>

                    <h2 className="font-display text-3xl font-bold sm:text-4xl">
                        Tools of my{' '}
                        <span className="text-primary">trade.</span>
                    </h2>

                    <p className="mt-3 text-muted">
                        A collection of technologies I use and explore
                        on my journey as a developer.
                    </p>

                </motion.div>

                {/* Category filters */}
                <div
                    className="mt-5 flex flex-wrap gap-2"
                    role="group"
                    aria-label="Filter technologies"
                >

                    {categories.map((item) => (
                        <button
                            key={item}
                            type="button"
                            aria-pressed={category === item}
                            onClick={() => setCategory(item)}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors ${category === item
                                ? 'border-primary bg-primary text-background'
                                : 'border-white/10 bg-surface text-muted hover:border-primary hover:text-primary'
                                }`}
                        >
                            {item}
                        </button>
                    ))}

                </div>

                {/* Interactive inventory */}
                <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">

                    {/* Left: Technologies */}
                    <div>

                        <div className="mb-3 flex items-center justify-between gap-3">

                            <p className="font-mono text-xs text-muted">
                                {filteredSkills.length} technologies
                            </p>

                            <p className="flex items-center gap-2 text-xs text-muted">
                                <MousePointerClick size={14} />
                                Select a tool
                            </p>

                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                            {filteredSkills.map((skill) => {
                                const isSelected =
                                    selectedSkill.id === skill.id

                                return (
                                    <motion.button
                                        key={skill.id}
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={() => setSelectedId(skill.id)}
                                        whileHover={
                                            reduceMotion
                                                ? undefined
                                                : { y: -4 }
                                        }
                                        whileTap={
                                            reduceMotion
                                                ? undefined
                                                : { scale: 0.97 }
                                        }
                                        className={`relative flex min-h-20 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border p-3 transition-colors ${isSelected
                                            ? 'border-primary bg-primary/10'
                                            : 'border-white/10 bg-surface hover:border-primary/50'
                                            }`}
                                    >

                                        {/* Technology symbol */}
                                        <span
                                            className="font-mono text-xl font-bold"
                                            style={{ color: skill.color }}
                                        >
                                            {skill.symbol}
                                        </span>

                                        {/* Technology name */}
                                        <span className="text-center text-sm font-medium">
                                            {skill.name}
                                        </span>

                                        {/* Selected indicator */}
                                        {isSelected && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute right-3 top-3 h-2 w-2 rounded-full bg-secondary"
                                            />
                                        )}

                                    </motion.button>
                                )
                            })}

                        </div>

                    </div>

                    {/* Right: Selected technology details */}
                    <div
                        aria-live="polite"
                        className="overflow-hidden rounded-3xl border border-primary/20 bg-surface"
                    >

                        {/* Inspector header */}
                        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">

                            <Terminal
                                size={18}
                                className="text-primary"
                            />

                            <span className="font-mono text-xs text-muted">
                                tool-inspector.ts
                            </span>

                        </div>

                        {/* Animated skill details */}
                        <motion.div
                            key={selectedSkill.id}
                            initial={
                                reduceMotion
                                    ? false
                                    : { opacity: 0, y: 12 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.3,
                            }}
                            className="p-5 sm:p-6"
                        >

                            {/* Large technology symbol */}
                            <div
                                className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-background font-mono text-3xl font-bold"
                                style={{ color: selectedSkill.color }}
                            >
                                {selectedSkill.symbol}
                            </div>

                            <p className="font-mono text-xs text-secondary">
                                {selectedSkill.category}
                            </p>

                            <h3 className="mt-2 text-2xl font-bold">
                                {selectedSkill.name}
                            </h3>

                            <p className="mt-4 text-sm leading-relaxed text-muted">
                                {selectedSkill.description}
                            </p>

                            {/* Humorous developer note */}
                            <div className="mt-6 rounded-xl border border-secondary/15 bg-secondary/5 p-4">

                                <div className="mb-2 flex items-center gap-2 text-xs text-secondary">
                                    <Code2 size={15} />
                                    Developer's note
                                </div>

                                <p className="font-mono text-sm leading-relaxed text-foreground">
                                    {selectedSkill.joke}
                                </p>

                            </div>

                        </motion.div>

                    </div>

                </div>

            </div>

        </section>
    )
}