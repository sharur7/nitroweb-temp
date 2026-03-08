'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { track } from '@/lib/posthog';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Hobby',
      price: 'Free',
      description: 'Perfect for getting started with NitroCloud',
      features: [
        '1 Team Members',
        '1 Projects',
        '1,000 NitroApp Requests/month',
        '0 NitroChat Requests/month',
        'Usage-based pricing available',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$30',
      description: 'For growing teams with advanced features',
      features: [
        '1 Team Members',
        '5 Projects',
        '10,000 NitroApp Requests/month',
        '5,000 NitroChat Requests/month',
        'Usage-based pricing available',
      ],
      cta: 'Upgrade to Pro',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For multiple teams and custom needs',
      features: [
        'All Pro features',
        'Custom team and project limits',
        'Dedicated account manager',
        'Enterprise-level support',
        'Custom integrations',
        'SLA and compliance',
      ],
      cta: 'Contact',
      highlighted: false,
    },
  ];

  return (
    <div className="bg-background text-foreground mt-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight">
            Plans and Pricing
          </h1>
          <p className="font-body text-lg text-muted-foreground mb-6">
            Receive unlimited credits when you pay yearly, and save on your plan
          </p>

          <div className="inline-flex items-center bg-white/[0.03] rounded-full p-1 border border-white/10">
            <button
              type="button"
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-medium font-body transition-colors',
                !isAnnual
                  ? 'bg-white/10 text-white'
                  : 'text-muted-foreground hover:text-white'
              )}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button
              type="button"
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-medium font-body transition-colors',
                isAnnual
                  ? 'bg-white/10 text-white'
                  : 'text-muted-foreground hover:text-white'
              )}
              onClick={() => setIsAnnual(true)}
            >
              Annual
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'relative rounded-2xl border p-6 transition-all duration-300',
                plan.highlighted
                  ? 'border-white/10 bg-white/[0.02] md:scale-[1.02] shadow-xl shadow-black/20'
                  : 'border-white/[0.08] hover:border-white/10'
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-white/10 rounded-full blur-[2px]" />
                    <div className="relative px-4 py-1.5 bg-white/[0.03] backdrop-blur-sm rounded-full border border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-block w-1 h-1 rounded-full bg-signal-blue animate-pulse" />
                        <span className="text-xs font-medium font-body text-white/80">
                          Most Popular
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-heading text-xl font-medium text-foreground mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-heading text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="font-body text-sm text-muted-foreground">
                      per user/{isAnnual ? 'year' : 'month'}
                    </span>
                  )}
                </div>
                <p className="font-body text-sm text-muted-foreground mt-4">
                  {plan.description}
                </p>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-signal-blue" />
                    <span className="font-body text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={plan.cta === 'Contact' ? 'https://cloud.nitrostack.ai/contact' : 'https://cloud.nitrostack.ai/auth/login'}
                className={cn(
                  'block w-full py-2.5 px-4 rounded-xl text-sm font-medium font-body text-center transition-colors',
                  plan.highlighted
                    ? 'bg-white text-black hover:bg-white/90'
                    : 'border border-white/10 text-white hover:bg-white/[0.03]'
                )}
                onClick={() => track('biz_pricing_cta_clicked', { plan: plan.name.toLowerCase(), cta_label: plan.cta, destination: plan.cta === 'Contact' ? 'internal_contact' : 'external_signup', billing_period: isAnnual ? 'annual' : 'monthly' })}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
