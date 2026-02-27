'use client';

import React from 'react';
import { StatCard } from "@/components/ui/card-10";
import { ArrowUpRight, ArrowDownRight, Activity, Bug, Users } from "lucide-react";

const Stats = () => {
    return (
        <section className="py-24 sm:py-32 bg-[#0a0a0a] border-y border-white/[0.05]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    <StatCard
                        title="Active Developers"
                        value={95}
                        change={32}
                        changeDescription="last week"
                        icon={<Users className="h-5 w-5 text-emerald-400" />}
                    />
                    <StatCard
                        title="Bugs squashed"
                        value={88}
                        change={15}
                        changeDescription="last month"
                        icon={<Bug className="h-5 w-5 text-emerald-400" />}
                    />
                    <StatCard
                        title="System Uptime"
                        value={99}
                        change={0.5}
                        changeDescription="last 24h"
                        icon={<Activity className="h-5 w-5 text-emerald-400" />}
                    />
                </div>
            </div>
        </section>
    );
};

export default Stats;
