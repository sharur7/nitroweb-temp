'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { track, identifyWebLead } from '@/lib/posthog';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            track('core_contact_modal_opened', { source_page: window.location.pathname });
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-background/60 backdrop-blur-sm"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-2xl bg-[#0E0F14] border border-border rounded-xl shadow-2xl overflow-hidden"
                >
                    <div className="flex items-center justify-between p-6 border-b border-border/50">
                        <h2 className="text-2xl font-bold font-heading text-foreground">Contact Us</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-muted/70 rounded-full transition-colors text-foreground/60 hover:text-foreground"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <form
                        className="p-8 space-y-6 overflow-y-auto max-h-[80vh] font-body"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const fd = new FormData(e.currentTarget);
                            const email = String(fd.get('email') ?? '')
                                .trim()
                                .toLowerCase();
                            const name = String(fd.get('name') ?? '').trim();
                            if (email) {
                                identifyWebLead(email, { name: name || undefined });
                            }
                            track('core_contact_form_submitted', {
                                form_type: 'modal',
                                source_page: window.location.pathname,
                                submitted_at: new Date().toISOString(),
                                user_email: email,
                                has_company_website: Boolean(String(fd.get('website') ?? '').trim()),
                                country: String(fd.get('country') ?? ''),
                                company_size: String(fd.get('company_size') ?? ''),
                            });
                        }}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground/60">Company email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="name@company.com"
                                    className="w-full bg-muted/70 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-signal-blue transition-colors"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground/60">Your name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="John Doe"
                                    className="w-full bg-muted/70 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-signal-blue transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground/60">Country *</label>
                                <select name="country" className="w-full bg-muted/70 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-signal-blue transition-colors">
                                    <option value="">Select a country</option>
                                    <option value="us">United States</option>
                                    <option value="uk">United Kingdom</option>
                                    <option value="in">India</option>
                                    {/* More countries can be added */}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground/60">Company website *</label>
                                <input
                                    type="url"
                                    name="website"
                                    placeholder="https://company.com"
                                    className="w-full bg-muted/70 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-signal-blue transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground/60">Company size *</label>
                            <select name="company_size" className="w-full bg-muted/70 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-signal-blue transition-colors">
                                <option value="">Select company size</option>
                                <option value="1-10">1-10 employees</option>
                                <option value="11-50">11-50 employees</option>
                                <option value="51-200">51-200 employees</option>
                                <option value="201-500">201-500 employees</option>
                                <option value="500+">500+ employees</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground/60">My need * (Select all that apply)</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {['NitroStack SDK', 'NitroStudio', 'NitroCloud', 'NitroChat'].map((item) => (
                                    <label key={item} className="flex items-center space-x-3 bg-muted/70 border border-border rounded-lg px-4 py-3 cursor-pointer hover:bg-muted/90 transition-colors hover:border-signal-blue/50">
                                        <input type="checkbox" className="w-4 h-4 rounded border-border bg-muted/70 text-signal-blue focus:ring-signal-blue cursor-pointer" />
                                        <span className="text-sm text-foreground/80">{item}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground/60">Use case *</label>
                            <textarea
                                placeholder="How can we help?"
                                className="w-full bg-muted/70 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-signal-blue transition-colors h-32 resize-none"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-signal-blue hover:bg-signal-blue/90 text-foreground font-bold py-4 rounded-lg transition-all transform active:scale-95 shadow-lg shadow-signal-blue/20"
                        >
                            Book a call
                        </button>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ContactModal;
