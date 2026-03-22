const caseStudies = [
    {
        title: "E-commerce Recommendations",
        tag: "RAG ENGINE",
        icon: "shopping_cart",
        problem:
            "Customers unable to find specific products in a 50k SKU catalog via basic search.",
        solution:
            'Deployed Semantic RAG search allowing natural language queries like "hiking gear for rainy autumn".',
        result: "42% Increase in AOV",
        color: "bg-blue-50 text-blue-600",
    },
    {
        title: "Procurement PO Validation",
        tag: "DOC AUTOMATION",
        icon: "description",
        problem:
            "Finance team manually verifying 1,200 invoices per week against warehouse receipts.",
        solution:
            "Automated 3-way matching agent using Vision-LLMs to flag discrepancies in seconds.",
        result: "95% Touchless Invoicing",
        color: "bg-purple-50 text-purple-600",
    },
    {
        title: "Voice AI Sales SDR",
        tag: "VOICE AI",
        icon: "record_voice_over",
        problem:
            "Sales VP spending 25 hours/week on manual lead qualification and discovery calls.",
        solution:
            "Deployed an autonomous Voice AI agent to handle initial discovery and qualify leads 24/7.",
        result: "22 Hours Saved / Week",
        color: "bg-green-50 text-green-600",
    },
];

export default function CaseStudiesSection() {
    return (
        <section id="case-studies" className="py-32 bg-surface-container-low overflow-hidden">
            <div className="max-w-7xl mx-auto px-8">
                <div className="mb-20">
                    <span className="text-secondary font-black tracking-widest text-xs uppercase mb-4 block">
                        Proven Results
                    </span>
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-inverse-surface max-w-3xl">
                        Operational Success Stories
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {caseStudies.map((cs) => (
                        <div
                            key={cs.title}
                            className="group bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-outline-variant/10 flex flex-col h-full"
                        >
                            <div className="flex justify-between items-start mb-10">
                                <div className={`w-14 h-14 rounded-2xl ${cs.color} flex items-center justify-center`}>
                                    <span className="material-symbols-outlined text-3xl">{cs.icon}</span>
                                </div>
                                <span className="text-[10px] font-black underline decoration-2 decoration-secondary/30 underline-offset-4 tracking-tighter text-on-surface-variant">
                                    {cs.tag}
                                </span>
                            </div>

                            <h3 className="text-2xl font-black mb-10 group-hover:text-secondary transition-colors">
                                {cs.title}
                            </h3>

                            <div className="space-y-8 flex-1">
                                <div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50 mb-3 flex items-center gap-2">
                                        <div className="w-1 h-3 bg-red-400 rounded-full"></div>
                                        Problem
                                    </div>
                                    <p className="text-on-surface-variant text-sm leading-relaxed">{cs.problem}</p>
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50 mb-3 flex items-center gap-2">
                                        <div className="w-1 h-3 bg-green-400 rounded-full"></div>
                                        Solution
                                    </div>
                                    <p className="text-on-surface-variant text-sm leading-relaxed">
                                        {cs.solution}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-outline-variant/10">
                                <div className="text-3xl font-black text-secondary tracking-tighter">
                                    {cs.result}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 flex justify-center lg:justify-start">
                    <a
                        href="https://cal.com/manish-mandal-ofbw27/30min"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-inverse-surface font-bold flex items-center gap-3 hover:gap-5 transition-all group"
                    >
                        View more success stories
                        <span className="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform">east</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
