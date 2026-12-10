'use client';

import React, { useState, type FormEvent } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, Globe, MapPin } from 'lucide-react';
import { track, identifyWebLead } from '@/lib/posthog';

export default function ContactPage() {
    const [isContactOpen, setIsContactOpen] = useState(false);

    const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const email = String(fd.get('email') ?? '')
            .trim()
            .toLowerCase();
        const firstName = String(fd.get('firstname') ?? '').trim();
        const lastName = String(fd.get('lastname') ?? '').trim();
        const message = String(fd.get('message') ?? '');
        if (email) {
            identifyWebLead(email, {
                first_name: firstName || undefined,
                last_name: lastName || undefined,
                name: [firstName, lastName].filter(Boolean).join(' ').trim() || undefined,
            });
        }
        track('core_contact_form_submitted', {
            form_type: 'page',
            source_page: '/contact',
            submitted_at: new Date().toISOString(),
            user_email: email,
            role: String(fd.get('role') ?? ''),
            company_size: String(fd.get('company-size') ?? ''),
            interests_selected_count: fd.getAll('interest').length,
            message_length_chars: message.length,
            subject_length_chars: String(fd.get('subject') ?? '').length,
        });
    };

    return (
        <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
            <Navbar onContactClick={() => setIsContactOpen(true)} />

            <main className="pt-32 pb-20">
                <section className="container mx-auto px-4">
                    <div className="mx-auto flex max-w-screen-xl flex-col justify-between gap-16 lg:flex-row lg:gap-20">
                        {/* Left Column: Info */}
                        <div className="mx-auto flex max-w-md flex-col justify-between gap-12 lg:mx-0">
                            <div className="text-center lg:text-left">
                                <h1 className="mb-4 text-3xl sm:text-5xl font-black tracking-tighter lg:text-7xl font-poppins uppercase text-foreground">
                                    Contact Us
                                </h1>
                                <p className="text-foreground/50 text-lg leading-relaxed">
                                    Have questions about NitroStack? Need enterprise support or want to explore partnerships? We&apos;d love to hear from you.
                                </p>
                            </div>
                            <div className="mx-auto w-full lg:mx-0">
                                <h3 className="mb-8 text-center text-2xl font-bold lg:text-left font-poppins text-foreground">
                                    Contact Details
                                </h3>
                                <ul className="space-y-5">
                                    <li className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-muted/70 border border-border flex items-center justify-center shrink-0">
                                            <Phone size={18} className="text-foreground/60" />
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-foreground/30 uppercase tracking-widest">Phone</span>
                                            <p className="text-foreground/80 font-medium">+1 (415) 555-0132</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-muted/70 border border-border flex items-center justify-center shrink-0">
                                            <Mail size={18} className="text-foreground/60" />
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-foreground/30 uppercase tracking-widest">Email</span>
                                            <p className="text-foreground/80 font-medium">
                                                <a href="mailto:contact@nitrostack.ai" className="underline hover:text-foreground transition-colors">contact@nitrostack.ai</a>
                                            </p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-muted/70 border border-border flex items-center justify-center shrink-0">
                                            <Globe size={18} className="text-foreground/60" />
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-foreground/30 uppercase tracking-widest">Web</span>
                                            <p className="text-foreground/80 font-medium">
                                                <a href="https://nitrostack.ai" target="_blank" className="underline hover:text-foreground transition-colors">nitrostack.ai</a>
                                            </p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-muted/70 border border-border flex items-center justify-center shrink-0">
                                            <MapPin size={18} className="text-foreground/60" />
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-foreground/30 uppercase tracking-widest">Location</span>
                                            <p className="text-foreground/80 font-medium">San Francisco, CA</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <form
                            className="mx-auto flex w-full max-w-screen-md flex-col gap-6 rounded-[2rem] border border-border bg-[#0A0A0A] p-8 md:p-12"
                            onSubmit={handleContactSubmit}
                        >
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="firstname" className="text-foreground/60 text-sm font-bold">First Name *</Label>
                                    <Input type="text" id="firstname" name="firstname" placeholder="John" className="bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue" required />
                                </div>
                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="lastname" className="text-foreground/60 text-sm font-bold">Last Name *</Label>
                                    <Input type="text" id="lastname" name="lastname" placeholder="Doe" className="bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue" required />
                                </div>
                            </div>

                            <div className="grid w-full items-center gap-2">
                                <Label htmlFor="email" className="text-foreground/60 text-sm font-bold">Work Email *</Label>
                                <Input type="email" id="email" name="email" placeholder="john@company.com" className="bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue" required />
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="company" className="text-foreground/60 text-sm font-bold">Company Name *</Label>
                                    <Input type="text" id="company" name="company" placeholder="Acme Inc." className="bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue" required />
                                </div>
                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="website" className="text-foreground/60 text-sm font-bold">Company Website</Label>
                                    <Input type="url" id="website" name="website" placeholder="https://company.com" className="bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue" />
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="role" className="text-foreground/60 text-sm font-bold">Your Role *</Label>
                                    <select id="role" name="role" required className="flex h-12 w-full rounded-xl border border-border bg-muted/70 px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue">
                                        <option value="" className="bg-[#0A0A0A]">Select your role</option>
                                        <option value="cto" className="bg-[#0A0A0A]">CTO / VP Engineering</option>
                                        <option value="engineering-manager" className="bg-[#0A0A0A]">Engineering Manager</option>
                                        <option value="developer" className="bg-[#0A0A0A]">Software Developer</option>
                                        <option value="devops" className="bg-[#0A0A0A]">DevOps / Platform Engineer</option>
                                        <option value="product" className="bg-[#0A0A0A]">Product Manager</option>
                                        <option value="founder" className="bg-[#0A0A0A]">Founder / CEO</option>
                                        <option value="other" className="bg-[#0A0A0A]">Other</option>
                                    </select>
                                </div>
                                <div className="grid w-full items-center gap-2">
                                    <Label htmlFor="company-size" className="text-foreground/60 text-sm font-bold">Company Size *</Label>
                                    <select id="company-size" name="company-size" required className="flex h-12 w-full rounded-xl border border-border bg-muted/70 px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue">
                                        <option value="" className="bg-[#0A0A0A]">Select size</option>
                                        <option value="1-10" className="bg-[#0A0A0A]">1–10 employees</option>
                                        <option value="11-50" className="bg-[#0A0A0A]">11–50 employees</option>
                                        <option value="51-200" className="bg-[#0A0A0A]">51–200 employees</option>
                                        <option value="201-500" className="bg-[#0A0A0A]">201–500 employees</option>
                                        <option value="500+" className="bg-[#0A0A0A]">500+ employees</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid w-full items-center gap-2">
                                <Label htmlFor="interest" className="text-foreground/60 text-sm font-bold">Interested In *</Label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {['NitroStack SDK', 'NitroStudio', 'NitroCloud', 'NitroChat', 'Enterprise Support', 'Partnership'].map((item) => (
                                        <label key={item} className="flex items-center space-x-3 bg-muted/70 border border-border rounded-xl px-4 py-3 cursor-pointer hover:bg-muted/90 transition-colors hover:border-border">
                                            <input type="checkbox" name="interest" value={item} className="w-4 h-4 rounded border-border bg-muted/70 text-signal-blue focus:ring-signal-blue cursor-pointer" />
                                            <span className="text-sm text-foreground/70">{item}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="grid w-full items-center gap-2">
                                <Label htmlFor="subject" className="text-foreground/60 text-sm font-bold">Subject *</Label>
                                <Input type="text" id="subject" name="subject" placeholder="How can we help?" className="bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue" required />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="message" className="text-foreground/60 text-sm font-bold">Message *</Label>
                                <Textarea placeholder="Tell us about your project and requirements..." id="message" name="message" className="bg-muted/70 border-border text-foreground placeholder:text-foreground/30 min-h-[120px] rounded-xl focus-visible:ring-signal-blue resize-none" required />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-14 text-base font-black rounded-xl bg-white text-black hover:bg-white/90 transition-all uppercase tracking-widest mt-2"
                            >
                                Send Message
                            </Button>
                        </form>
                    </div>
                </section>
            </main>

            <Footer />
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
