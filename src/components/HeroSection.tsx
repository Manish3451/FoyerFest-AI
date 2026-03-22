export default function HeroSection() {
    return (
        <section className="relative pt-40 pb-32 overflow-hidden hero-gradient">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    {/* Left Content */}
                    <div className="lg:col-span-7">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-8">
                            The Future of Production AI
                        </span>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-inverse-surface leading-[0.9] mb-8">
                            Replace 40 Hours <br /> of Work with <br />
                            <span className="text-secondary">AI Agents</span>.
                        </h1>
                        <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed mb-12">
                            We build production-grade AI systems using RAG, multi-agent
                            orchestration, and voice automation. Architectural intelligence
                            that delivers measurable ROI.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="https://cal.com/manish-mandal-ofbw27/30min"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-secondary text-on-secondary px-8 py-4 rounded-xl text-lg font-bold hover:bg-secondary-dim transition-all shadow-xl shadow-secondary/20 flex items-center gap-2"
                            >
                                Book Demo{" "}
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </a>
                            <a
                                href="#case-studies"
                                className="bg-white border border-outline-variant/20 text-inverse-surface px-8 py-4 rounded-xl text-lg font-bold hover:bg-surface-container-low transition-all"
                            >
                                See Use Cases
                            </a>
                        </div>
                    </div>

                    {/* Right: Workflow Visualization */}
                    <div className="lg:col-span-5 relative">
                        <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-2xl shadow-on-surface/5 border border-outline-variant/10 relative z-10">
                            <div className="space-y-6">
                                {/* Input */}
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/5">
                                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                                        <span className="material-symbols-outlined">database</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="h-2 w-24 bg-secondary/20 rounded-full mb-2"></div>
                                        <div className="h-2 w-16 bg-outline-variant/20 rounded-full"></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">
                                        Input
                                    </span>
                                </div>
                                <div className="flex justify-center">
                                    <span className="material-symbols-outlined text-outline-variant">
                                        south
                                    </span>
                                </div>

                                {/* Reasoning */}
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-inverse-surface text-on-primary shadow-xl">
                                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                                        <span className="material-symbols-outlined">neurology</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="h-2 w-32 bg-on-primary/30 rounded-full mb-2"></div>
                                        <div className="h-2 w-20 bg-on-primary/10 rounded-full"></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">
                                        Reasoning
                                    </span>
                                </div>
                                <div className="flex justify-center">
                                    <span className="material-symbols-outlined text-outline-variant">
                                        south
                                    </span>
                                </div>

                                {/* Output */}
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-outline-variant/5">
                                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-600">
                                        <span className="material-symbols-outlined">task_alt</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="h-2 w-28 bg-green-500/20 rounded-full mb-2"></div>
                                        <div className="h-2 w-12 bg-outline-variant/20 rounded-full"></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">
                                        Output
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Decorative blobs */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>
                        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
