const techStack = ["LangGraph", "OpenAI", "Pinecone", "Vercel", "Anthropic"];

export default function TechStackSection() {
    return (
        <section className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-8 text-center">
                <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-12">
                    Built using the Modern AI Stack
                </h4>
                <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    {techStack.map((tech) => (
                        <div key={tech} className="font-black text-2xl tracking-tighter">
                            {tech}
                        </div>
                    ))}
                </div>
                <div className="mt-16 inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-surface-container-high text-on-surface font-bold text-sm">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    We only deploy production-ready, SOC-2 compliant infrastructure.
                </div>
            </div>
        </section>
    );
}
