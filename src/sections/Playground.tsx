import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
    Terminal,
    ArrowRight,
    Gamepad2,
    Trash2,
} from 'lucide-react'

import { skills } from '../data/skills'

interface TerminalEntry {
    command: string
    response: string
}

const jokes = [
    'I fixed a bug. Now the bug has friends.',
    'CSS: Completely Stressful Styling.',
    'My code works. Please do not ask why.',
    'A semicolon walked into a bar. Syntax error.',
    'Debugging is like being a detective in a crime movie where you are also the murderer.',
]

const commands = [
    'help',
    'about',
    'skills',
    'joke',
    'hire',
    'secret',
]

export default function Playground() {
    const [command, setCommand] = useState('')
    const [history, setHistory] = useState<TerminalEntry[]>([])
    const [jokeIndex, setJokeIndex] = useState(0)
    const [secretUnlocked, setSecretUnlocked] = useState(false)

    const outputRef = useRef<HTMLDivElement>(null)

    const reduceMotion = useReducedMotion()

    // Scroll to the newest terminal output
    useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop =
                outputRef.current.scrollHeight
        }
    }, [history])

    // Process supported commands
    function executeCommand(value: string) {
        const input = value.trim().toLowerCase()

        if (!input) return

        setCommand('')

        if (input === 'clear') {
            setHistory([])
            return
        }

        let response = ''

        switch (input) {
            case 'help':
                response =
                    'Available commands:\n' +
                    'about  - Learn about Alisha\n' +
                    'skills - Explore my technologies\n' +
                    'joke   - Developer humour\n' +
                    'hire   - A very good decision\n' +
                    'secret - Discover something hidden\n' +
                    'clear  - Clear the terminal'
                break

            case 'about':
                response =
                    'Alisha: curious developer, creative thinker, ' +
                    'and professional bug negotiator. Based in Nepal.'
                break

            case 'skills':
                response = skills
                    .map((skill) => `→ ${skill.name}`)
                    .join('\n')
                break

            case 'joke':
                response = jokes[jokeIndex]

                setJokeIndex(
                    (previous) => (previous + 1) % jokes.length
                )
                break

            case 'hire':
                response =
                    'Excellent decision detected!\n' +
                    'Curiosity: enabled.\n' +
                    'Creativity: enabled.\n' +
                    'Ready to collaborate: true.'
                break

            case 'secret':
                response =
                    'Achievement unlocked: Curious Explorer!\n' +
                    'Congratulations, you found my little secret.'

                setSecretUnlocked(true)
                break

            default:
                response =
                    `Command "${input}" not found. ` +
                    'Even my bugs are confused. Try help.'
        }

        setHistory((previous) => [
            ...previous,
            {
                command: input,
                response,
            },
        ])
    }

    // Handle terminal form submission
    function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault()
        executeCommand(command)
    }

    return (
        <section
            id="playground"
            className="relative scroll-mt-24 overflow-hidden border-t border-white/10 py-16"
        >

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-primary/10 blur-[120px]"
            />

            <div className="relative mx-auto max-w-7xl px-6">

                <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">

                    {/* Left: Introduction */}
                    <motion.div
                        initial={
                            reduceMotion
                                ? false
                                : { opacity: 0, x: -20 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.5,
                        }}
                    >

                        <div className="mb-4 flex items-center gap-2 font-mono text-sm text-secondary">

                            <Gamepad2 size={20} />

                            Developer playground

                        </div>

                        <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">

                            Curiosity has
                            <br />

                            <span className="text-primary">
                                entered the chat.
                            </span>

                        </h2>

                        <p className="mt-5 max-w-md leading-relaxed text-muted">
                            Not everything has to be serious.
                            Explore my little developer terminal,
                            discover hidden commands, and have some fun.
                        </p>

                        <p className="mt-4 font-mono text-sm text-secondary">
                            No coding experience required.
                        </p>

                        {/* Quick command buttons */}
                        <div className="mt-7 flex flex-wrap gap-2">

                            {commands.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => executeCommand(item)}
                                    className="cursor-pointer rounded-lg border border-white/10 bg-surface px-3 py-2 font-mono text-xs text-primary transition-colors hover:border-primary hover:bg-primary/10"
                                >
                                    $ {item}
                                </button>
                            ))}

                        </div>

                        {/* Hidden achievement */}
                        {secretUnlocked && (
                            <motion.div
                                initial={
                                    reduceMotion
                                        ? false
                                        : { opacity: 0, y: 10 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-6 rounded-xl border border-secondary/30 bg-secondary/5 p-4"
                            >

                                <p className="text-sm font-medium text-secondary">
                                    🏆 Achievement unlocked!
                                </p>

                                <p className="mt-1 text-sm text-muted">
                                    Curious Explorer
                                </p>

                            </motion.div>
                        )}

                    </motion.div>

                    {/* Right: Interactive terminal */}
                    <motion.div
                        initial={
                            reduceMotion
                                ? false
                                : { opacity: 0, x: 20 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.5,
                        }}
                        className="overflow-hidden rounded-2xl border border-primary/20 bg-surface shadow-2xl"
                    >

                        {/* Terminal header */}
                        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">

                            <div className="flex gap-2" aria-hidden="true">
                                <span className="h-3 w-3 rounded-full bg-red-400" />
                                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                                <span className="h-3 w-3 rounded-full bg-green-400" />
                            </div>

                            <span className="flex-1 text-center font-mono text-xs text-muted">
                                alisha@portfolio:~
                            </span>

                            <button
                                type="button"
                                onClick={() => executeCommand('clear')}
                                aria-label="Clear terminal"
                                title="Clear terminal"
                                className="cursor-pointer text-muted transition-colors hover:text-primary"
                            >
                                <Trash2 size={17} />
                            </button>

                        </div>

                        {/* Terminal output */}
                        <div
                            ref={outputRef}
                            role="log"
                            aria-label="Terminal output"
                            tabIndex={0}
                            className="h-64 overflow-y-auto bg-background p-5 font-mono text-sm leading-relaxed"
                        >

                            <div className="mb-4 flex items-center gap-2 text-primary">

                                <Terminal size={17} />

                                Welcome to Alisha OS!

                            </div>

                            <p className="mb-5 text-muted">
                                Type 'help' to begin exploring.
                            </p>

                            {history.map((entry, index) => (
                                <div key={index} className="mb-4">

                                    <p className="mb-1 break-words text-primary">
                                        alisha@portfolio:~$ {entry.command}
                                    </p>

                                    <p className="whitespace-pre-wrap break-words text-secondary">
                                        {entry.response}
                                    </p>

                                </div>
                            ))}

                        </div>

                        {/* Terminal command input */}
                        <form
                            onSubmit={handleSubmit}
                            className="flex items-center gap-3 border-t border-white/10 px-4 py-3"
                        >

                            <span className="font-mono text-secondary">
                                $
                            </span>

                            <input
                                type="text"
                                value={command}
                                onChange={(event) =>
                                    setCommand(event.target.value)
                                }
                                aria-label="Terminal command"
                                placeholder="Enter a command..."
                                autoComplete="off"
                                spellCheck={false}
                                maxLength={80}
                                className="min-w-0 flex-1 bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted"
                            />

                            <button
                                type="submit"
                                aria-label="Execute command"
                                disabled={!command.trim()}
                                className="cursor-pointer rounded-lg bg-primary p-2 text-background transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ArrowRight size={18} />
                            </button>

                        </form>

                    </motion.div>

                </div>

            </div>

        </section>
    )
}