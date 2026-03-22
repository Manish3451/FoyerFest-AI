const steps = [
    {
        number: "01",
        title: "Data Ingestion",
        description:
            "Connecting to your silos: Google Drive, Notion, SQL, or PDFs.",
    },
    {
        number: "02",
        title: "AI Reasoning",
        description:
            "Applying custom prompt chains and LangGraph orchestration for complex tasks.",
    },
    {
        number: "03",
        title: "Output + Validation",
        description:
            "Rigorous testing layer to ensure zero hallucinations and deterministic results.",
    },
    {
        number: "04",
        title: "Deployment",
        description:
            "Seamless integration via API or custom dashboard into your existing stack.",
    },
];

const gridItems = [
    { icon: "cloud_download", label: "Connect", dark: false, iconColor: "text-secondary" },
    { icon: "memory", label: "Process", dark: true, iconColor: "text-secondary" },
    { icon: "verified", label: "Validate", dark: false, iconColor: "text-green-500" },
    { icon: "rocket_launch", label: "Scale", dark: false, iconColor: "text-secondary" },
];

export default function HowItWorksSection() {
    return (
        <section id="intelligence" className="py-32 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    {/* Steps */}
                    <div>
                        <h2 className="text-5xl font-black tracking-tighter text-inverse-surface mb-12">
                            How We Build
                        </h2>
                        <div className="space-y-12">
                            {steps.map((step) => (
                                <div key={step.number} className="flex gap-8 group">
                                    <div className="text-5xl font-black text-outline-variant/30 group-hover:text-secondary transition-colors">
                                        {step.number}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                                        <p className="text-on-surface-variant">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Grid visualization */}
                    <div className="relative p-12 bg-surface-container rounded-2xl border border-outline-variant/10 shadow-sm">
                        <div className="grid grid-cols-2 gap-8 relative z-10">
                            {gridItems.map((item) => (
                                <div
                                    key={item.label}
                                    className={`aspect-square ${item.dark
                                        ? "bg-inverse-surface text-white"
                                        : "bg-white"
                                        } rounded-xl shadow-sm flex items-center justify-center p-6 text-center border border-outline-variant/5`}
                                >
                                    <div>
                                        <span
                                            className={`material-symbols-outlined ${item.iconColor} text-4xl mb-4 block`}
                                        >
                                            {item.icon}
                                        </span>
                                        <div className="font-bold text-xs uppercase tracking-widest">
                                            {item.label}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {/* Decorative SVG */}
                        <svg
                            className="absolute inset-0 w-full h-full pointer-events-none opacity-10"
                            viewBox="0 0 100 100"
                        >
                            <path
                                d="M 25 25 L 75 25 L 75 75 L 25 75 Z"
                                fill="none"
                                stroke="currentColor"
                                strokeDasharray="2 2"
                                strokeWidth="0.5"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
