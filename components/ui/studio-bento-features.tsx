"use client";

import * as React from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { BentoGridShowcase } from "@/components/ui/bento-product-features";
import {
    Settings2,
    Command,
    Plus,
    Zap,
    Mic,
    Activity,
    Box,
    Cpu,
    Terminal,
} from "lucide-react";

const IntegrationCard = () => (
    <Card className="flex h-full flex-col border-white/10 bg-black/40 backdrop-blur-sm">
        <CardHeader>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-signal-blue/10">
                <Cpu className="h-6 w-6 text-signal-blue" />
            </div>
            <CardTitle className="font-heading">Multi-Project MCP</CardTitle>
            <CardDescription className="font-body text-white/60">
                Connect to multiple MCP servers at once. Tabs, project switcher, and 'All' mode aggregate tools across your stack. Debug everything without switching windows.
            </CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto flex items-center justify-between">
            <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
                <Settings2 className="mr-2 h-4 w-4" />
                Manage Projects
            </Button>
            <Switch
                className="data-[state=checked]:bg-signal-blue"
                aria-label="Toggle auto-connect"
                defaultChecked
            />
        </CardFooter>
    </Card>
);

const TrackersCard = () => (
    <Card className="h-full border-white/10 bg-black/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-col justify-between p-6">
            <div>
                <CardTitle className="text-base font-medium font-heading">MCP Inspector</CardTitle>
                <CardDescription className="font-body text-white/60">Browse every tool, resource, and prompt. Fill forms, hit execute, see results. No test code needed.</CardDescription>
            </div>
            <div className="flex -space-x-2 overflow-hidden">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-signal-blue/20 ring-2 ring-background">
                    <Box className="h-4 w-4 text-signal-blue" />
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-blue/20 ring-2 ring-background">
                    <Zap className="h-4 w-4 text-sky-blue" />
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success/20 ring-2 ring-background">
                    <Terminal className="h-4 w-4 text-success" />
                </div>
            </div>
        </CardContent>
    </Card>
);

const FocusCard = () => (
    <Card className="h-full border-white/10 bg-black/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-col justify-between p-6">
            <div className="flex items-start justify-between">
                <div>
                    <CardTitle className="text-base font-medium font-heading">Ops Canvas</CardTitle>
                    <CardDescription className="font-body text-white/60">See the full AI reasoning flow: which tools, what order, how long. Debugging, finally visual.</CardDescription>
                </div>
                <Badge variant="outline" className="border-sky-blue/30 text-sky-blue bg-sky-blue/5">
                    Live
                </Badge>
            </div>
            <div>
                <span className="text-6xl font-bold font-heading text-white">42%</span>
            </div>
            <div className="flex justify-between text-xs text-white/40 font-body">
                <span>Latency: 124ms</span>
                <span>Monthly Usage</span>
            </div>
        </CardContent>
    </Card>
);

const StatisticCard = () => (
    <Card className="relative h-full w-full overflow-hidden border-white/10 bg-black/40 backdrop-blur-sm">
        <div
            className="absolute inset-0 opacity-10"
            style={{
                backgroundImage: "radial-gradient(var(--signal-blue) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
            }}
        />
        <CardContent className="relative z-10 flex h-full items-center justify-center p-6">
            <span className="text-8xl font-bold font-heading text-white/90">10X</span>
        </CardContent>
    </Card>
);

const ProductivityCard = () => (
    <Card className="h-full border-white/10 bg-black/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-col justify-end p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-sky-blue/10">
                <Mic className="h-5 w-5 text-sky-blue" />
            </div>
            <CardTitle className="text-base font-medium font-heading">Voice Mode</CardTitle>
            <CardDescription className="font-body text-white/60">
                Speech-to-text and ElevenLabs TTS in 7 languages. Hands-free MCP development when you need it.
            </CardDescription>
        </CardContent>
    </Card>
);

const ShortcutsCard = () => (
    <Card className="h-full border-white/10 bg-black/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-wrap items-center justify-between gap-4 p-6">
            <div>
                <CardTitle className="text-base font-medium font-heading">Shortcut Keys</CardTitle>
                <CardDescription className="font-body text-white/60">
                    Jump between Inspector, AI Chat, and Ops Canvas instantly. The keyboard shortcuts you'd expect.
                </CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/5 font-mono text-xs font-medium text-white/60 shadow-sm">
                    <Command className="h-3 w-3" />
                </div>
                <Plus className="h-3 w-3 text-white/20" />
                <div className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/5 font-mono text-xs font-medium text-white/60 shadow-sm">
                    I
                </div>
            </div>
        </CardContent>
    </Card>
);

export function StudioBentoFeatures() {
    return (
        <div className="w-full max-w-7xl mx-auto px-6 py-20 lg:py-32">
            <div className="mb-16 text-center space-y-4">
                <Badge variant="outline" className="bg-white/5 text-white border-white/10 px-4 py-1 rounded-full text-sm font-bold">
                    Features
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white font-heading">
                    The IDE You Wished Existed
                </h2>
                <p className="text-lg text-white/50 max-w-2xl mx-auto font-body">
                    Every feature built to answer one question: what is my MCP server actually doing?
                </p>
            </div>

            <BentoGridShowcase
                integration={<IntegrationCard />}
                trackers={<TrackersCard />}
                statistic={<StatisticCard />}
                focus={<FocusCard />}
                productivity={<ProductivityCard />}
                shortcuts={<ShortcutsCard />}
            />
        </div>
    );
}
