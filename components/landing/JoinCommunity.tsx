import { ScrollFillText } from './ScrollTone';
import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { DiscordIcon, LinkedinIcon, XIcon, YoutubeIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import { Container, Eyebrow, Heading, Lead, Section, glowCard, primaryBtn } from './primitives';

const DISCORD_URL = 'https://discord.gg/QkYesRzU4r';

const SOCIALS: { name: string; href: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { name: 'GitHub', href: 'https://github.com/nitrocloudofficial/nitrostack', icon: Github },
  { name: 'X', href: 'https://x.com/nitrostackai', icon: XIcon },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/nitrostack-ai/', icon: LinkedinIcon },
  { name: 'YouTube', href: 'https://www.youtube.com/@nitrostack', icon: YoutubeIcon },
];

/** Landing-page community section: one Discord call to action plus small social links. */
export default function JoinCommunity() {
  return (
    <Section id="community">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Community</Eyebrow>
            <Heading className="mt-3">
              <ScrollFillText text="Build MCP with thousands of developers" />
            </Heading>
            <Lead className="mt-4 max-w-md">Get early access to releases, share your servers, and shape where Model Context Protocol goes next.</Lead>
            <div className="mt-8 flex items-center gap-2">
              <span className="mr-2 text-sm text-muted-foreground">Follow along</span>
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground/[0.05] text-foreground/70 transition-colors hover:bg-[#187CF4]/10 hover:text-[#1366D6] dark:bg-white/[0.06] dark:hover:text-[#9BD0FF]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className={cn(glowCard, 'group flex flex-col p-8 sm:p-10')}>
            <span className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#5865F2] text-white">
                <DiscordIcon className="h-6 w-6" />
              </span>
              <span className="text-sm text-muted-foreground">2,500+ builders</span>
            </span>
            <span className="mt-10 block font-poppins text-[1.6rem] font-normal leading-tight tracking-[-0.02em] text-foreground">Join the NitroStack Discord</span>
            <span className="mt-2 block max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Ask questions, share what you ship, and get answers from the engineers who build NitroStack.
            </span>
            <span className={cn(primaryBtn, 'mt-8 w-fit bg-[#5865F2] shadow-none group-hover:bg-[#4752C4]')}>
              Join Discord <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </Container>
    </Section>
  );
}
