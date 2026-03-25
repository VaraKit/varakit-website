"use client";

import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Loader, Sparkles } from "lucide-react";
import { FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";


export function Footer() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const startYear = 2025;
    const currentYear = new Date().getFullYear();
    const shortYear = currentYear.toString().slice(-2);

    const copyright =
        startYear === currentYear
            ? `© ${startYear} VaraKit. All rights reserved.`
            : `© ${startYear}–${shortYear} VaraKit. All rights reserved.`;


    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email || !email.includes("@")) {
            toast.error("Please enter a valid email address");
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch("/api/newsletter/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (data.success) {
                toast.success("Thanks for subscribing! We'll keep you updated.");
                setEmail("");
            } else {
                toast.error(data.error || "Failed to subscribe");
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <footer className="relative bg-slate-950 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* Newsletter Signup Section */}
                <div className="max-w-2xl mx-auto mb-12">
                    <div className="relative">
                        <div className="absolute inset-0 bg-linear-to-br from-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
                        <div className="relative backdrop-blur-2xl bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-8 text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm mb-4">
                                <Sparkles className="w-4 h-4 text-cyan-400" />
                                <span className="text-cyan-300 text-sm">Stay Updated</span>
                            </div>
                            <h3 className="text-white mb-2 text-2xl">Be the First to Know</h3>
                            <p className="text-slate-300 mb-6">
                                Get early access to new features and exclusive updates
                            </p>

                            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 flex-1"
                                    disabled={isLoading}
                                />
                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg whitespace-nowrap"
                                >
                                    {isLoading ? <Loader className="w-4 h-4 animate-spin" /> : "Notify Me"}
                                </Button>
                            </form>

                            <p className="text-xs text-slate-500 mt-4">
                                Join 5,000+ users already on the waitlist
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">

                    {/* Brand */}
                    <div>
                        <img src="/images/logo.png" alt="VaraKit" className="h-8 mb-4" />
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Your all-in-one AI-powered platform for building and growing your brand.
                        </p>
                        <div className="flex gap-3 mt-4">
                            <a target="_blank" href="https://www.facebook.com/profile.php?id=61582381734541" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                                <FaFacebook className="w-4 h-4 text-slate-400" />
                            </a>
                            <a target="_blank" href="https://www.instagram.com/varakit.ai/" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                                <FaInstagram className="w-4 h-4 text-slate-400" />
                            </a>

                            <a target="_blank" href="https://www.linkedin.com/company/varakit/?viewAsMember=true" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                                <FaLinkedin className="w-4 h-4 text-slate-400" />
                            </a>
                            <a target="_blank" href="https://www.youtube.com/@VaraKit.ai.solutions" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                                <FaYoutube className="w-4 h-4 text-slate-400" />
                            </a>
                        </div>
                    </div>

                    {/* Product */}
                    <div>
                        <h4 className="text-white mb-4">Product</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/ai-web-builder" className="text-slate-400 hover:text-cyan-400 transition-colors">Website Builder</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Features</a></li>
                            <li><a href="/pricing" className="text-slate-400 hover:text-cyan-400 transition-colors">Pricing</a></li>
                            {/* <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Templates</a></li> */}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/about" className="text-slate-400 hover:text-cyan-400 transition-colors">About Us</a></li>
                            {/* <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Blog</a></li> */}
                            {/* <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Careers</a></li> */}
                            <li><a href="/contact" className="text-slate-400 hover:text-cyan-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    {/* <div>
            <h4 className="text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Community</a></li>
              <li><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">Status</a></li>
            </ul>
          </div> */}
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        {copyright}
                    </p>
                    <div className="flex gap-6 text-sm">
                        <a href="/privacy" className="text-slate-500 hover:text-slate-400 transition-colors">Privacy Policy</a>
                        <a href="/terms" className="text-slate-500 hover:text-slate-400 transition-colors">Terms of Service</a>
                        <a href="/privacy#cookies" className="text-slate-500 hover:text-slate-400 transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}