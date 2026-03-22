export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 glass-nav shadow-[0_4px_12px_rgba(17,48,105,0.04)] h-20 flex items-center">
            <div className="flex justify-between items-center max-w-7xl mx-auto px-8 w-full">
                <div className="text-xl font-black tracking-tighter text-inverse-surface">
                    FoyerFest AI
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    <a
                        className="text-secondary font-bold border-b-2 border-secondary py-1 text-sm tracking-tight"
                        href="#solutions"
                    >
                        Solutions
                    </a>
                    <a
                        className="text-on-surface-variant hover:text-inverse-surface transition-colors text-sm font-medium tracking-tight py-1"
                        href="#case-studies"
                    >
                        Case Studies
                    </a>
                    <a
                        className="text-on-surface-variant hover:text-inverse-surface transition-colors text-sm font-medium tracking-tight py-1"
                        href="#intelligence"
                    >
                        Intelligence
                    </a>
                </div>
                <div className="flex items-center gap-4">
                    <a
                        href="https://cal.com/manish-mandal-ofbw27/30min"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-secondary hover:bg-secondary-dim text-on-secondary px-6 py-2.5 rounded-lg text-sm font-bold tracking-tight transition-all duration-300 transform hover:scale-[1.01] shadow-md shadow-secondary/10"
                    >
                        Book Demo
                    </a>
                </div>
            </div>
        </nav>
    );
}
