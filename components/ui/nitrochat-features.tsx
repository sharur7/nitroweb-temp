'use client'
import { Activity, MessageCircle, Palette, CheckCircle2 } from 'lucide-react'
import DottedMap from 'dotted-map'
import { Area, AreaChart, CartesianGrid } from 'recharts'
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

export function NitroChatFeatures() {
    return (
        <section className="px-4 py-16 md:py-32 bg-[var(--bg-base)]">
            <div className="mx-auto grid max-w-5xl border border-[var(--border-panel)] md:grid-cols-2 rounded-lg overflow-hidden shadow-brand-medium">
                <div className="bg-[var(--bg-surface)]/50 backdrop-blur-sm">
                    <div className="p-6 sm:p-12">
                        <span className="text-[var(--text-muted)] flex items-center gap-2 font-body text-sm font-medium">
                            <MessageCircle className="size-4 text-[var(--signal-blue)]" strokeWidth={1.5} />
                            MCP Protocol · SSE Transport
                        </span>

                        <h3 className="mt-8 text-2xl font-medium text-[var(--text-primary)] font-heading leading-tight">
                            Connect to any MCP server over HTTP/SSE. Auto-reconnect, tool execution, real-time streaming,the chat frontend you don't have to build.
                        </h3>
                    </div>

                    <div aria-hidden className="relative min-h-[220px]">
                        <div className="absolute inset-0 z-10 m-auto size-fit">
                            <div className="rounded-md bg-[var(--bg-surface)] z-[1] relative flex size-fit w-fit items-center gap-2 border border-[var(--signal-blue)]/30 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-brand-low">
                                <span className="flex size-2 rounded-full bg-[var(--status-success)] animate-pulse" />
                                42 MCP Servers Connected
                            </div>
                            <div className="rounded-md bg-[var(--bg-base)] absolute inset-2 -bottom-2 mx-auto border border-[var(--border-panel)] px-3 py-4 text-xs font-medium shadow-brand-low"></div>
                        </div>

                        <div className="relative overflow-hidden h-full">
                            <div className="bg-gradient-to-t from-[var(--bg-base)] via-transparent to-transparent z-1 absolute inset-0"></div>
                            <Map />
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden border-t border-[var(--border-panel)] bg-[var(--bg-surface)] p-6 sm:p-12 md:border-0 md:border-l md:border-[var(--border-panel)]">
                    <div className="relative z-10">
                        <span className="text-[var(--text-muted)] flex items-center gap-2 font-body text-sm font-medium">
                            <Palette className="size-4 text-[var(--sky-blue)]" strokeWidth={1.5} />
                            White-label branding
                        </span>

                        <h3 className="my-8 text-2xl font-medium text-[var(--text-primary)] font-heading leading-tight">
                            11 color tokens, custom CSS, your logo, your layout. Make it look like your product built it,because your customers will think it did.
                        </h3>
                    </div>
                    <div aria-hidden className="flex flex-col gap-8">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="flex justify-center items-center size-5 rounded-full border border-[var(--signal-blue)]/30 bg-[var(--signal-blue)]/10">
                                    <span className="size-2 rounded-full bg-[var(--signal-blue)]" />
                                </span>
                                <span className="text-[var(--text-muted)] text-[10px] font-bold font-body uppercase tracking-widest">User Query</span>
                            </div>
                            <div className="rounded-md bg-[var(--bg-base)] border border-[var(--border-panel)] mt-1.5 w-[90%] p-4 text-sm text-[var(--text-primary)] font-body shadow-brand-low">
                                I need to check the inventory levels for our Q3 launch products.
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-2 justify-end text-right">
                                <span className="text-[var(--status-success)] text-[10px] font-bold font-body uppercase tracking-widest flex items-center gap-1">
                                    <CheckCircle2 size={12} strokeWidth={2.5} />
                                    MCP Tool: get_inventory
                                </span>
                            </div>
                            <div className="rounded-md mb-1 ml-auto w-[90%] bg-[var(--signal-blue)] p-4 text-sm text-foreground font-medium font-body shadow-brand-medium">
                                Checked inventory via MCP. We have 1,240 units available for the Q3 special edition.
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-full border-y border-[var(--border-panel)] p-6 sm:p-12 bg-[var(--bg-surface)]/30 text-center relative overflow-hidden backdrop-blur-sm">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,var(--signal-blue)10,transparent_70%)] pointer-events-none opacity-20" />
                    <h2 className="text-3xl sm:text-4xl font-bold lg:text-7xl text-[var(--text-primary)] font-heading tracking-tighter">
                        99.99% <span className="text-[var(--signal-blue)]">Uptime</span>
                    </h2>
                    <p className="text-[var(--text-muted)] mt-4 font-body text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
                        Deployed on NitroCloud with <span className="text-[var(--sky-blue)] font-medium font-heading">auto-scaling Knative</span>,HTTPS, custom domains, and the reliability your customers expect.
                    </p>
                </div>

                <div className="relative col-span-full bg-[var(--bg-surface)]/50 backdrop-blur-sm">
                    <div className="absolute z-10 max-w-lg px-6 pr-12 pt-6 md:px-12 md:pt-12">
                        <span className="text-[var(--text-muted)] flex items-center gap-2 font-body text-sm font-medium">
                            <Activity className="size-4 text-[var(--signal-blue)]" strokeWidth={1.5} />
                            Real-time monitoring
                        </span>

                        <h2 className="my-8 text-3xl font-semibold text-[var(--text-primary)] font-heading leading-tight tracking-tight">
                            Live metrics and latency tracking. <span className="text-[var(--text-muted)] font-normal">See what's happening in real time,before your users notice.</span>
                        </h2>
                    </div>
                    <MonitoringChart />
                </div>
            </div>
        </section>
    )
}

const map = new DottedMap({ height: 55, grid: 'diagonal' })
const points = map.getPoints()

const Map = () => {
    const viewBox = `0 0 120 60`
    return (
        <svg viewBox={viewBox} className="w-full h-auto opacity-30">
            {points.map((point, index) => (
                <circle key={index} cx={point.x} cy={point.y} r={0.15} fill="var(--text-muted)" />
            ))}
        </svg>
    )
}

const chartConfig = {
    requests: {
        label: 'Requests',
        color: 'var(--signal-blue)',
    },
    latency: {
        label: 'Latency (ms)',
        color: 'var(--sky-blue)',
    },
} satisfies ChartConfig

const chartData = [
    { month: 'Jan', requests: 56, latency: 224 },
    { month: 'Feb', requests: 120, latency: 180 },
    { month: 'Mar', requests: 180, latency: 150 },
    { month: 'Apr', requests: 280, latency: 120 },
    { month: 'May', requests: 400, latency: 95 },
    { month: 'Jun', requests: 620, latency: 82 },
]

const MonitoringChart = () => {
    return (
        <ChartContainer className="h-120 aspect-auto md:h-[450px] w-full" config={chartConfig}>
            <AreaChart
                accessibilityLayer
                data={chartData}
                margin={{
                    left: 0,
                    right: 0,
                    top: 100
                }}>
                <defs>
                    <linearGradient id="fillRequests" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--signal-blue)" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="var(--signal-blue)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="fillLatency" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--sky-blue)" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="var(--sky-blue)" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--border-panel)" strokeDasharray="3 3" />
                <ChartTooltip active cursor={false} content={<ChartTooltipContent className="bg-[var(--bg-surface)] border-[var(--border-panel)] text-[var(--text-primary)] rounded-md shadow-brand-high" />} />
                <Area strokeWidth={2} dataKey="requests" type="monotone" fill="url(#fillRequests)" stroke="var(--signal-blue)" stackId="a" />
                <Area strokeWidth={2} dataKey="latency" type="monotone" fill="url(#fillLatency)" stroke="var(--sky-blue)" stackId="b" />
            </AreaChart>
        </ChartContainer>
    )
}
