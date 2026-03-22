export default function ProblemSolutionSection() {
    return (
        <section className="py-24 bg-inverse-surface text-on-primary overflow-hidden">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    {/* Left: Legacy Operations */}
                    <div className="space-y-12">
                        <h2 className="text-4xl font-black tracking-tight mb-8">
                            Legacy Operations
                        </h2>
                        <div className="space-y-8">
                            <div className="flex gap-6 items-start opacity-60">
                                <span className="material-symbols-outlined text-red-400 mt-1">
                                    block
                                </span>
                                <div>
                                    <h4 className="font-bold text-lg mb-2">Manual Processing</h4>
                                    <p className="text-on-primary/60 text-sm">
                                        Teams spending 60% of their time on repetitive data entry
                                        and verification.
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start opacity-60">
                                <span className="material-symbols-outlined text-red-400 mt-1">
                                    schedule
                                </span>
                                <div>
                                    <h4 className="font-bold text-lg mb-2">
                                        Support Bottlenecks
                                    </h4>
                                    <p className="text-on-primary/60 text-sm">
                                        Average response times measured in hours, losing customers
                                        to friction.
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-6 items-start opacity-60">
                                <span className="material-symbols-outlined text-red-400 mt-1">
                                    warning
                                </span>
                                <div>
                                    <h4 className="font-bold text-lg mb-2">Human Error Rate</h4>
                                    <p className="text-on-primary/60 text-sm">
                                        Operational leakage due to manual oversight in complex
                                        workflows.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Neural Systems */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-secondary/20 blur-[120px] pointer-events-none"></div>
                        <div className="relative space-y-12">
                            <h2 className="text-4xl font-black tracking-tight mb-8">
                                Neural Systems
                            </h2>
                            <div className="space-y-8">
                                <div className="flex gap-6 items-start">
                                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                                        <span className="material-symbols-outlined text-white text-sm">
                                            bolt
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-2 text-secondary">
                                            RAG Intelligent Search
                                        </h4>
                                        <p className="text-on-primary/80 text-sm">
                                            Instant synthesis of thousands of documents with 99.9%
                                            accuracy.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-6 items-start">
                                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                                        <span className="material-symbols-outlined text-white text-sm">
                                            record_voice_over
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-2 text-secondary">
                                            Autonomous Voice Agents
                                        </h4>
                                        <p className="text-on-primary/80 text-sm">
                                            Real-time low-latency voice handling calls with
                                            human-like reasoning.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-6 items-start">
                                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                                        <span className="material-symbols-outlined text-white text-sm">
                                            shield
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg mb-2 text-secondary">
                                            Automated Verification
                                        </h4>
                                        <p className="text-on-primary/80 text-sm">
                                            Zero-touch document auditing and automated process
                                            validation.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
