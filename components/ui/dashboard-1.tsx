'use client';

import * as React from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Filter, Users, Clock, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ActivityStat {
  label: string;
  value: number;
  color: string;
}

interface TeamMember {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface MarketingDashboardProps {
  title?: string;
  teamActivities: {
    totalHours: number;
    suffix?: string;
    stats: ActivityStat[];
  };
  team: {
    memberCount: number;
    label?: string;
    members: TeamMember[];
  };
  cta: {
    text: string;
    buttonText: string;
    onButtonClick: () => void;
  };
  onFilterClick?: () => void;
  className?: string;
}

const AnimatedNumber = ({ value }: { value: number }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Number.isInteger(value) ? Math.round(latest) : Math.round(latest * 10) / 10,
  );

  React.useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.5,
      ease: 'easeOut',
    });
    return controls.stop;
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
};

export const MarketingDashboard = React.forwardRef<
  HTMLDivElement,
  MarketingDashboardProps
>(({ title = 'Pass activity', teamActivities, team, cta, onFilterClick, className }, ref) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const hoverTransition = { type: 'spring' as const, stiffness: 300, damping: 15 };

  return (
    <motion.div
      ref={ref}
      className={cn(
        'w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-white backdrop-blur-md',
        className,
      )}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      <motion.div variants={itemVariants} className="mb-6 flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold text-white">{title}</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onFilterClick}
          aria-label="Filter activity"
          className="text-white/65 hover:bg-white/5 hover:text-white"
        >
          <Filter className="h-5 w-5" />
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.03, y: -5 }}
          transition={hoverTransition}
        >
          <Card className="h-full overflow-hidden rounded-xl border-white/10 bg-white/[0.025] p-4 text-white">
            <CardContent className="p-2">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-medium text-white/55">Credits used</p>
                <Clock className="h-5 w-5 text-white/55" />
              </div>
              <div className="mb-4">
                <span className="font-heading text-4xl font-bold text-white">
                  <AnimatedNumber value={teamActivities.totalHours} />
                </span>
                <span className="ml-1 text-white/55">{teamActivities.suffix ?? 'hours'}</span>
              </div>
              <div className="mb-2 flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                {teamActivities.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className={cn('h-full', stat.color)}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stat.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/50">
                {teamActivities.stats.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-1.5">
                    <span className={cn('h-2 w-2 rounded-full', stat.color)} />
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.03, y: -5 }}
          transition={hoverTransition}
        >
          <Card className="h-full overflow-hidden rounded-xl border-[#05A3FD]/25 bg-[#05A3FD]/10 p-4">
            <CardContent className="p-2">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-medium text-[#05A3FD]">{team.label ?? 'Builders'}</p>
                <Users className="h-5 w-5 text-[#05A3FD]" />
              </div>
              <div className="mb-6">
                <span className="font-heading text-4xl font-bold text-white">
                  <AnimatedNumber value={team.memberCount} />
                </span>
                <span className="ml-1 text-[#05A3FD]/80">active</span>
              </div>
              <div className="flex -space-x-2">
                {team.members.slice(0, 4).map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.2, zIndex: 10, y: -2 }}
                  >
                    <Avatar className="border-2 border-[#0A0B10]">
                      <AvatarImage src={member.avatarUrl} alt={member.name} />
                      <AvatarFallback className="bg-white/10 text-[10px] text-white">
                        {member.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  </motion.div>
                ))}
                <div className="ml-1.5 flex h-10 items-center rounded-full border border-white/15 bg-black/40 px-2.5 text-[11px] font-medium text-white/70">
                  +{Math.max(0, team.memberCount - team.members.length)}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        transition={hoverTransition}
        className="mt-4"
      >
        <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-full bg-[#05A3FD]/15 p-2 text-[#05A3FD]">
              <Zap className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-white/65">{cta.text}</p>
          </div>
          <Button
            onClick={cta.onButtonClick}
            className="shrink-0 bg-white text-black hover:bg-white/90"
          >
            {cta.buttonText}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
});

MarketingDashboard.displayName = 'MarketingDashboard';
