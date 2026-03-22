const footerLinks = {
    Platform: ["Solutions", "Intelligence", "Integrations"],
    Company: ["Founders", "Careers", "LinkedIn"],
    Legal: ["Privacy", "Terms", "Sitemap"],
};

export default function Footer() {
    return (
        <footer className="bg-surface-container-low py-20 w-full">
            <div className="max-w-7xl mx-auto px-8 grid grid-cols-12 gap-12">
                {/* Brand */}
                <div className="col-span-12 md:col-span-4">
                    <div className="text-xl font-black text-inverse-surface mb-6">
                        FoyerFest AI
                    </div>
                    <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs mb-8">
                        © 2026 FoyerFest AI. Architectural Intelligence for the Modern
                        Enterprise.
                    </p>
                    <div className="flex gap-4">
                        <a
                            className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-secondary hover:text-white transition-all"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-sm">share</span>
                        </a>
                        <a
                            className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-secondary hover:text-white transition-all"
                            href="#"
                        >
                            <span className="material-symbols-outlined text-sm">public</span>
                        </a>
                    </div>
                </div>

                {/* Link columns */}
                {Object.entries(footerLinks).map(([heading, links]) => (
                    <div key={heading} className="col-span-6 md:col-span-2">
                        <h5 className="font-bold text-sm mb-6 uppercase tracking-widest text-inverse-surface">
                            {heading}
                        </h5>
                        <ul className="space-y-4">
                            {links.map((link) => (
                                <li key={link}>
                                    <a
                                        className="text-on-surface-variant hover:text-secondary text-sm transition-colors"
                                        href="#"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </footer>
    );
}
