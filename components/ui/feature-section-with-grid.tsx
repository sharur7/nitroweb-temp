import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const features = [
    {
        title: "Declarative NitroSDK",
        description: "Build production-ready MCP servers with TypeScript decorators and Zod validation. Minimal boilerplate, maximum performance.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
        gradient: "from-blue-500/20 to-sky-500/5"
    },
    {
        title: "White-label NitroChat",
        description: "A beautiful, customizable Next.js chat interface that connects to your MCP servers with multi-provider AI support.",
        image: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?q=80&w=2070&auto=format&fit=crop",
        gradient: "from-purple-500/20 to-pink-500/5"
    },
    {
        title: "Serverless NitroCloud",
        description: "Deploy MCP servers and chat clients with one click. Auto-scaling, custom domains, and enterprise-grade security included.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2144&auto=format&fit=crop",
        gradient: "from-emerald-500/20 to-teal-500/5"
    },
    {
        title: "Visual NitroStudio",
        description: "The ultimate IDE for MCP. Test tools, browse resources, and visualize AI reasoning flows in real-time.",
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2070&auto=format&fit=crop",
        gradient: "from-orange-500/20 to-amber-500/5"
    },
    {
        title: "Secure NitroAuth",
        description: "Enterprise-ready authentication modules for JWT, OAuth 2.1, and API keys. Secure your MCP ecosystem out of the box.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        gradient: "from-red-500/20 to-rose-500/5"
    },
    {
        title: "Interactive NitroWidgets",
        description: "React SDK for building rich, interactive tool UIs that render natively in any Nitro-compatible MCP client.",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1974&auto=format&fit=crop",
        gradient: "from-indigo-500/20 to-cyan-500/5"
    }
];

function Feature() {
    return (
        <div className="w-full py-20 lg:py-32 bg-background" id="features">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex flex-col items-center text-center gap-8 mb-20">
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-4 py-1 rounded-full text-sm font-bold">
                        Features
                    </Badge>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-4xl leading-tight">
                        Why we are better than Others
                    </h2>
                    <p className="text-lg text-foreground/50 max-w-3xl leading-relaxed">
                        NitroStack delivers superior value, support, and peace of mind by providing a comprehensive,
                        integrated ecosystem for Model Context Protocol development.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={cn(
                                "group relative flex flex-col rounded-[2rem] overflow-hidden border border-border bg-zinc-950 transition-all duration-500",
                                "hover:scale-[1.03] hover:border-border hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]"
                            )}
                        >
                            {/* Top Visual Area - Reduced height by ~10% */}
                            <div className={cn("h-64 w-full relative flex items-center justify-center p-8 bg-gradient-to-br", feature.gradient)}>
                                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-105">
                                    <img
                                        src={feature.image}
                                        alt={feature.title}
                                        className="w-full h-full object-cover opacity-90"
                                    />
                                    <div className="absolute inset-0 bg-background/10 mix-blend-overlay" />
                                </div>
                            </div>

                            {/* Bottom Content Area */}
                            <div className="flex flex-col gap-4 p-8 bg-[#0E0F14] flex-grow">
                                <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors duration-300 text-center">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-foreground/50 leading-relaxed text-center">
                                    {feature.description}
                                </p>
                            </div>

                            {/* Subtle Inner Glow on Hover */}
                            <div className="absolute inset-0 pointer-events-none border border-white/0 group-hover:border-border rounded-[2rem] transition-all duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export { Feature };
