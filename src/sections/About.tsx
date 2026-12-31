import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
    ArrowUpRight,
    MapPin,
    MessageCircle,
    Sparkles,
    RefreshCw,
} from 'lucide-react'

import avatar from '../assets/avatar.png'

const thoughts = [
    'Everything is under control. Probably.',
    'That error was definitely not there yesterday.',
    '99 little bugs in the code...',
    'Just one more line of code!',
    'Trust me, I am debugging.',
    'It worked five minutes ago.',
    'Error 404: Motivation not found.',
]

export default function About() {
    const [thoughtIndex, setThoughtIndex] = useState(0)

    const reduceMotion = useReducedMotion()

    function nextThought() {
        setThoughtIndex(
            (previous) => (previous + 1) % thoughts.length
        )
    }

    return (
        <section
            id="about"
            className="relative scroll-mt-24 overflow-hidden border-t border-white/10 py-16"
        >
            {/* Decorative background glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"
            />

            <div className="relative mx-auto max-w-7xl px-6">

                <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">

                    {/* Left: Illustrated portrait */}
                    <motion.figure
                        initial={
                            reduceMotion
                                ? false
                                : { opacity: 0, x: -30 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.6,
                        }}
                        className="relative mx-auto w-full max-w-[280px]"
                    >

                        {/* Portrait wrapper */}
                        <div className="relative">

                            {/* Decorative tilted frame */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 -rotate-3 rounded-3xl border-2 border-primary/50"
                            />

                            {/* Avatar image */}
                            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-surface p-2 shadow-2xl">

                                <img
                                    src={avatar}
                                    alt="Illustrated portrait of Alisha debugging code in a server room"
                                    loading="lazy"
                                    className="h-auto w-full rounded-2xl"
                                />

                            </div>

                        </div>

                        {/* Interactive speech bubble */}
                        <button
                            type="button"
                            onClick={nextThought}
                            aria-label="Reveal another developer thought"
                            className="relative mx-auto -mt-8 flex min-h-20 w-[90%] items-center gap-3 rounded-2xl border border-primary/30 bg-surface p-4 text-left shadow-xl transition-colors hover:border-primary hover:bg-primary/10"
                        >

                            <MessageCircle
                                size={22}
                                className="shrink-0 text-primary"
                                aria-hidden="true"
                            />

                            <span aria-live="polite" className="flex-1">

                                <motion.span
                                    key={thoughtIndex}
                                    initial={
                                        reduceMotion
                                            ? false
                                            : { opacity: 0, y: 5 }
                                    }
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: reduceMotion ? 0 : 0.2,
                                    }}
                                    className="block text-sm font-medium"
                                >
                                    {thoughts[thoughtIndex]}
                                </motion.span>

                            </span>

                            <RefreshCw
                                size={16}
                                className="shrink-0 text-muted"
                                aria-hidden="true"
                            />

                        </button>

                        <figcaption className="mt-4 text-center font-mono text-xs leading-relaxed text-muted">
                            Click the bubble to read my thoughts.
                        </figcaption>

                    </motion.figure>

                    {/* Right: Personal introduction */}
                    <motion.div
                        initial={
                            reduceMotion
                                ? false
                                : { opacity: 0, x: 30 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.6,
                        }}
                    >

                        {/* Introduction label */}
                        <div className="mb-5 inline-flex items-center gap-2 font-mono text-sm text-secondary">

                            <Sparkles
                                size={17}
                                aria-hidden="true"
                            />

                            The human behind the keyboard

                        </div>

                        {/* Main heading */}
                        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">

                            A developer.
                            <br />

                            A dreamer.
                            <br />

                            <span className="text-primary">
                                A work in progress.
                            </span>

                        </h2>

                        {/* Personal introduction */}
                        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                            Hey again! I'm Alisha, a curious developer
                            who loves exploring technology, solving
                            problems, and bringing creative ideas to life.
                        </p>

                        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                            I believe great software is not just about
                            writing code. It's about creating something
                            meaningful, useful, and enjoyable for people.
                        </p>

                        {/* Location */}
                        <div className="mt-6 flex items-center gap-2 text-sm text-secondary">

                            <MapPin
                                size={19}
                                className="shrink-0"
                                aria-hidden="true"
                            />

                            Based in Nepal · Thinking beyond borders

                        </div>

                        {/* Personality traits */}
                        <div className="mt-5 flex flex-wrap gap-3">

                            {[
                                'Creative thinker',
                                'Curious learner',
                                'Problem solver',
                            ].map((trait) => (

                                <span
                                    key={trait}
                                    className="rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-sm text-primary"
                                >
                                    {trait}
                                </span>

                            ))}

                        </div>

                        {/* Playful signature */}
                        <div className="mt-6 border-l-2 border-secondary pl-5">

                            <p className="text-sm italic leading-relaxed text-muted">
                                A little curiosity, a little chaos,
                                and a whole lot of determination.
                            </p>

                            <p className="mt-2 font-mono text-xs text-secondary">
                                — Alisha, still compiling...
                            </p>

                        </div>

                        {/* Contact link */}
                        <a
                            href="#contact"
                            className="mt-6 inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-secondary"
                        >

                            Let's get to know each other

                            <ArrowUpRight
                                size={18}
                                aria-hidden="true"
                            />

                        </a>

                    </motion.div>

                </div>

            </div>

        </section>
    )
}