const pillars = [
    {
        icon: "hub",
        title: "RAG + Product Intelligence",
        description:
            "Eliminate internal friction by surfacing the right data instantly across your entire enterprise knowledge base.",
        stat: "70%",
        label: "Reduction in Search Time",
    },
    {
        icon: "settings_voice",
        title: "Voice AI Agents",
        description:
            "Deploy conversational agents that can book appointments, handle support, and qualify leads via phone or web.",
        stat: "20+ Hours",
        label: "Saved Per Agent Per Day",
    },
    {
        icon: "description",
        title: "Document Automation",
        description:
            "Advanced OCR and LLM-based parsing to turn unstructured documents into structured, actionable business data.",
        stat: "90%",
        label: "Reduction in Manual Ops",
    },
];

export default function PillarsSection() {
    return (
        <section id="solutions" className="py-32 bg-surface">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-24">
                    <span className="text-secondary font-black tracking-widest text-xs uppercase mb-4 block">
                        Our Expertise
                    </span>
                    <h2 className="text-5xl font-black tracking-tighter text-inverse-surface">
                        Three Pillars of Automation
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pillars.map((pillar) => (
                        <div
                            key={pillar.title}
                            className="bg-surface-container-lowest p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 group border border-outline-variant/10"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-surface-container-high flex items-center justify-center mb-8 group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                                <span className="material-symbols-outlined text-3xl">
                                    {pillar.icon}
                                </span>
                            </div>
                            <h3 className="text-2xl font-black tracking-tight mb-4">
                                {pillar.title}
                            </h3>
                            <p className="text-on-surface-variant leading-relaxed mb-8">
                                {pillar.description}
                            </p>
                            <div className="text-4xl font-black text-secondary mb-2 tracking-tighter">
                                {pillar.stat}
                            </div>
                            <div className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                                {pillar.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
