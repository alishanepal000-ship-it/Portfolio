import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Playground', href: '#playground' },
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
            <nav
                className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
                aria-label="Main navigation"
            >
                {/* Logo */}
                <a href="#home" className="font-display text-2xl font-bold">
                    <span className="text-primary">alisha</span>
                    <span className="text-secondary">.</span>
                </a>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-muted transition-colors hover:text-primary"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Contact button */}
                <a
                    href="#contact"
                    className="hidden items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-secondary md:flex"
                >
                    Let's Talk
                    <ArrowUpRight size={16} />
                </a>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="rounded-lg p-2 text-foreground md:hidden"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                >
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </nav>

            {/* Mobile navigation */}
            {isOpen && (
                <div
                    id="mobile-navigation"
                    className="space-y-4 border-t border-white/10 bg-surface px-6 py-5 md:hidden"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block text-muted hover:text-primary"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-2 text-primary"
                    >
                        Let's Talk
                        <ArrowUpRight size={16} />
                    </a>
                </div>
            )}
        </header>
    )
}