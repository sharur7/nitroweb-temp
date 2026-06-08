'use client';

import React from 'react';
import {
    LayoutDashboard, FolderGit2, Server, Rocket,
    BarChart2, FileText, Bell, Plus, Send,
    Settings, Wifi, TrendingUp
} from 'lucide-react';

const BAR_DATA = [
    { month: 'Jan', value: 45, active: false },
    { month: 'Feb', value: 55, active: false },
    { month: 'Mar', value: 50, active: false },
    { month: 'Apr', value: 85, active: true },
    { month: 'May', value: 60, active: false },
    { month: 'Jun', value: 70, active: false },
];

const TOP_TOOLS = [
    { name: '@Tool get_stock', amount: '18.2K', color: '#187CF4', progress: 75 },
    { name: '@Resource inventory', amount: '14.1K', color: '#05A3FD', progress: 58 },
    { name: '@Prompt assistant', amount: '10.2K', color: '#A855F7', progress: 40 },
];

const DashboardPreview = () => {
    return (
        <div className="bg-[#13131A] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
            <div className="flex min-h-0 md:min-h-[560px]">
                {/* === SIDEBAR === */}
                <div className="hidden md:flex flex-col w-[220px] border-r border-white/[0.06] bg-[#111118] shrink-0">
                    {/* Logo */}
                    <div className="px-5 py-5 border-b border-white/[0.06]">
                        <span className="text-foreground font-bold font-heading text-base tracking-tight">NitroStack</span>
                    </div>

                    {/* Nav */}
                    <div className="flex-1 px-3 py-4 space-y-1">
                        <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.15em] px-3 mb-2">Platform</p>
                        <div className="flex items-center space-x-3 px-3 py-2.5 rounded-lg bg-signal-blue/10 text-signal-blue">
                            <LayoutDashboard size={16} />
                            <span className="text-sm font-medium">Dashboard</span>
                        </div>
                        {[
                            { icon: FolderGit2, label: 'Projects' },
                            { icon: Server, label: 'Servers' },
                            { icon: Rocket, label: 'Deployments' },
                        ].map(item => (
                            <div key={item.label} className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-foreground/40 hover:text-foreground/60 transition-colors">
                                <item.icon size={16} />
                                <span className="text-sm">{item.label}</span>
                            </div>
                        ))}

                        <p className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.15em] px-3 mb-2 mt-6 pt-4">Tools</p>
                        {[
                            { icon: BarChart2, label: 'Analytics' },
                            { icon: FileText, label: 'Logs' },
                        ].map(item => (
                            <div key={item.label} className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-foreground/40 hover:text-foreground/60 transition-colors">
                                <item.icon size={16} />
                                <span className="text-sm">{item.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* User */}
                    <div className="px-4 py-4 border-t border-white/[0.06] flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-signal-blue to-purple-500 flex items-center justify-center text-[11px] font-bold text-foreground">AM</div>
                            <div>
                                <div className="text-xs font-bold text-foreground/80">Alex Morgan</div>
                                <div className="text-[10px] text-foreground/30">Pro Plan</div>
                            </div>
                        </div>
                        <Settings size={14} className="text-foreground/20" />
                    </div>
                </div>

                {/* === MAIN CONTENT === */}
                <div className="flex-1 flex flex-col min-w-0">
                    {/* Header */}
                    <div className="flex flex-col gap-3 border-b border-white/[0.06] px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4 md:px-6">
                        <div>
                            <p className="text-[10px] text-foreground/30 font-medium uppercase tracking-widest">Overview</p>
                            <p className="text-sm font-bold text-foreground font-heading">Dashboard</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                            <div className="flex items-center space-x-1.5 bg-muted/70 border border-white/[0.08] rounded-full px-2.5 py-1.5 sm:px-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                                <span className="text-[10px] font-medium text-foreground/60 sm:text-[11px]">Live</span>
                            </div>
                            <button className="p-2 bg-muted/70 border border-white/[0.08] rounded-lg text-foreground/40">
                                <Bell size={14} />
                            </button>
                            <button className="flex items-center space-x-1.5 bg-muted/70 border border-white/[0.08] rounded-lg px-2.5 py-1.5 text-foreground/70 text-[10px] font-medium sm:px-3 sm:text-[11px]">
                                <Plus size={12} />
                                <span className="hidden sm:inline">New Server</span>
                                <span className="sm:hidden">New</span>
                            </button>
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-3 sm:gap-4 sm:p-5 md:p-6">
                        {/* Stat 1 */}
                        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-[0.15em]">Active Servers</p>
                                <div className="w-8 h-6 flex items-end space-x-[2px]">
                                    {[40, 60, 45, 80, 70].map((h, i) => (
                                        <div key={i} className="w-1 bg-signal-blue/40 rounded-full" style={{ height: `${h}%` }} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-foreground font-heading">24</p>
                            <div className="flex items-center space-x-1.5 mt-1">
                                <TrendingUp size={10} className="text-green-400" />
                                <span className="text-[10px] text-green-400 font-medium">12.5%</span>
                                <span className="text-[10px] text-foreground/20">vs last month</span>
                            </div>
                        </div>
                        {/* Stat 2 */}
                        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-[0.15em]">Total Requests</p>
                                <div className="w-8 h-6 flex items-end space-x-[2px]">
                                    {[30, 50, 65, 55, 75].map((h, i) => (
                                        <div key={i} className="w-1 bg-signal-blue/40 rounded-full" style={{ height: `${h}%` }} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-foreground font-heading">1.2M</p>
                            <div className="flex items-center space-x-1.5 mt-1">
                                <span className="text-[10px] text-green-400 font-medium">+2.1%</span>
                                <span className="text-[10px] text-foreground/20">vs last month</span>
                            </div>
                        </div>
                        {/* Stat 3 - Purple Card */}
                        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-4 relative overflow-hidden">
                            <div className="absolute top-3 right-3">
                                <Wifi size={18} className="text-foreground/30" />
                            </div>
                            <p className="text-[9px] font-bold text-foreground/50 uppercase tracking-[0.15em] mb-3">Current Plan</p>
                            <p className="text-xl font-bold text-foreground font-heading">Pro</p>
                            <p className="text-[11px] text-foreground/50 mt-0.5">•••• Enterprise</p>
                            <div className="mt-2">
                                <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded-full font-bold text-foreground">Active</span>
                            </div>
                        </div>
                    </div>

                    {/* Charts Row */}
                    <div className="grid grid-cols-1 gap-3 px-3 pb-3 sm:gap-4 sm:px-5 sm:pb-4 md:px-6 lg:grid-cols-5">
                        {/* Bar Chart - Request Volume */}
                        <div className="col-span-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 sm:p-5 lg:col-span-3">
                            <div className="mb-1 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                <h3 className="text-sm font-bold text-foreground font-heading">Request Volume</h3>
                                <div className="flex w-fit items-center space-x-1.5 bg-green-400/10 border border-green-400/20 rounded-full px-2.5 py-0.5">
                                    <span className="text-[10px] text-green-400 font-medium">+24% vs last month</span>
                                </div>
                            </div>
                            <p className="text-[10px] text-foreground/30 mb-6">Last 6 months</p>
                            <div className="flex items-end justify-between h-[140px] px-2">
                                {BAR_DATA.map((bar) => (
                                    <div key={bar.month} className="flex flex-col items-center flex-1 px-1">
                                        <div className="relative w-full flex justify-center">
                                            {bar.active && (
                                                <span className="absolute -top-6 text-[10px] font-bold text-foreground bg-muted/90 px-2 py-0.5 rounded">32K</span>
                                            )}
                                            <div
                                                className={`w-8 rounded-md transition-all ${bar.active ? 'bg-purple-500' : 'bg-white/[0.06]'}`}
                                                style={{ height: `${bar.value * 1.4}px` }}
                                            />
                                        </div>
                                        <span className={`text-[10px] mt-2 ${bar.active ? 'text-purple-400 font-bold' : 'text-foreground/25'}`}>
                                            {bar.month}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Top Tools */}
                        <div className="col-span-full bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 sm:p-5 lg:col-span-2">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="text-sm font-bold text-foreground font-heading">Top Tools</h3>
                                <span className="text-foreground/20 text-lg leading-none">···</span>
                            </div>
                            <p className="text-[10px] text-foreground/30 mb-4">Last 14 days</p>
                            <div className="flex items-baseline space-x-2 mb-5">
                                <span className="text-2xl font-bold text-foreground font-heading">42.5K</span>
                                <span className="text-[10px] text-green-400 font-medium flex items-center">
                                    <TrendingUp size={10} className="mr-0.5" /> 12%
                                </span>
                            </div>
                            <div className="space-y-4">
                                {TOP_TOOLS.map((tool) => (
                                    <div key={tool.name}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${tool.color}20` }}>
                                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: tool.color }} />
                                                </div>
                                                <span className="text-[11px] text-foreground/70 font-medium">{tool.name}</span>
                                            </div>
                                            <span className="text-[11px] text-foreground/50 font-medium">{tool.amount}</span>
                                        </div>
                                        <div className="h-1 bg-white/[0.04] rounded-full overflow-hidden">
                                            <div className="h-full rounded-full" style={{ width: `${tool.progress}%`, backgroundColor: tool.color }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar - Quick Deploy */}
                    <div className="mx-3 mb-3 flex flex-col gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 sm:mx-5 sm:mb-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 md:mx-6">
                        <div className="flex items-center space-x-3 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-signal-blue/10 flex items-center justify-center text-signal-blue">
                                <Send size={14} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-foreground">Quick Deploy</p>
                                <p className="text-[10px] text-foreground/30">Deploy to NitroCloud instantly</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                            <div className="hidden sm:flex -space-x-2">
                                {['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B'].map((c, i) => (
                                    <div key={i} className="w-7 h-7 rounded-full border-2 border-[#13131A]" style={{ backgroundColor: c }} />
                                ))}
                                <div className="w-7 h-7 rounded-full border-2 border-[#13131A] bg-muted/90 flex items-center justify-center text-[9px] text-foreground/40 font-bold">+4</div>
                            </div>
                            <div className="bg-muted/70 border border-white/[0.08] rounded-lg px-3 py-1.5 text-[11px] text-foreground/30 w-24">
                                main
                            </div>
                            <button className="bg-white text-[#13131A] text-[11px] font-bold px-4 py-1.5 rounded-lg hover:bg-white/90 transition-colors">
                                Deploy
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPreview;
