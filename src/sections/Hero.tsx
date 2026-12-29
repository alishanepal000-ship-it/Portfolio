import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
    ArrowUpRight,
    ArrowDown,
    Code2,
    Coffee,
    Sparkles,
    Terminal,
} from 'lucide-react'

const developerMessages = [
    'Currently debugging adulthood.',
    'Powered by curiosity and caffeine.',
    'It’s not a bug. It’s a surprise feature.',
    'Turning ideas into beautiful code.',
    'Works on my machine!',
]

export default function Hero() {
    const [messageIndex, setMessageIndex] = useState(0)
    const reduceMotion = useReducedMotion()

    const changeMessage = () => {
        setMessageIndex(
            (previous) => (previous + 1) % developerMessages.length
        )
    }

    return (
        <section
            id="home"
            className="relative scroll-mt-24 overflow-hidden"
        >
            {/* Decorative background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
            />

            <div className="relative mx-auto grid min-h-[85vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">

                {/* Left side: introduction */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.6 }}
                >
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/5 px-4 py-2 text-sm text-secondary">
                        <Sparkles size={16} />
                        Hello, world!
                    </div>

                    <h1 className="font-display text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                        Hey, I'm{' '}
                        <span className="text-primary">Alisha.</span>
                    </h1>

                    <h2 className="mt-5 text-2xl font-medium text-foreground sm:text-3xl">
                        Building things that matter.
                    </h2>

                    <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
                        A curious developer who enjoys turning ideas
                        into digital experiences — and occasionally
                        arguing with semicolons.
                    </p>

                    {/* Action buttons */}
                    <div className="mt-8 flex flex-wrap gap-4">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-medium text-background transition-colors hover:bg-secondary"
                        >
                            Explore my work
                            <ArrowUpRight size={18} />
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-medium transition-colors hover:border-primary hover:text-primary"
                        >
                            Say hello
                            <span aria-hidden="true">👋</span>
                        </a>
                    </div>
                </motion.div>

                {/* Right side: interactive developer card */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.6,
                        delay: reduceMotion ? 0 : 0.2,
                    }}
                    className="rounded-3xl border border-white/10 bg-surface p-6 shadow-2xl sm:p-8"
                >
                    {/* Terminal header */}
                    <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                        <div className="flex gap-2" aria-hidden="true">
                            <span className="h-3 w-3 rounded-full bg-red-400" />
                            <span className="h-3 w-3 rounded-full bg-yellow-400" />
                            <span className="h-3 w-3 rounded-full bg-green-400" />
                        </div>

                        <span className="flex items-center gap-2 font-mono text-xs text-muted">
                            <Terminal size={14} />
                            alisha.ts
                        </span>
                    </div>

                    {/* Code-style introduction */}
                    <pre className="overflow-x-auto font-mono text-sm leading-8 sm:text-base">
                        <code>
                            <span className="text-primary">const</span>
                            {' developer = {\n'}
                            <span className="text-muted">{'  name: '}</span>
                            <span className="text-secondary">"'Alisha'"</span>
                            {',\n'}
                            <span className="text-muted">{'  curiosity: '}</span>
                            <span className="text-primary">Infinity</span>
                            {',\n'}
                            <span className="text-muted">{'  learning: '}</span>
                            <span className="text-primary">true</span>
                            {',\n}'}
                        </code>
                    </pre>

                    {/* Developer personality cards */}
                    <div className="mt-6 grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-white/10 bg-background p-4">
                            <Code2 className="mb-2 text-primary" size={22} />
                            <p className="text-sm font-medium">Developer</p>
                            <p className="mt-1 text-xs text-muted">Always learning</p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-background p-4">
                            <Coffee className="mb-2 text-secondary" size={22} />
                            <p className="text-sm font-medium">Coffee</p>
                            <p className="mt-1 text-xs text-muted">Optional fuel</p>
                        </div>
                    </div>

                    {/* Interactive message */}
                    <button
                        type="button"
                        onClick={changeMessage}
                        className="mt-5 w-full rounded-xl border border-primary/20 bg-primary/5 p-4 text-left transition-colors hover:bg-primary/10"
                    >
                        <span className="block text-xs text-primary">
                            Click for developer wisdom ✨
                        </span>

                        <span
                            aria-live="polite"
                            className="mt-2 block text-sm text-foreground"
                        >
                            {developerMessages[messageIndex]}
                        </span>
                    </button>
                </motion.div>

                {/* Scroll indicator */}
                <a
                    href="#about"
                    aria-label="Scroll to about section"
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-primary"
                >
                    <ArrowDown size={22} />
                </a>
            </div>
        </section>
    )
}