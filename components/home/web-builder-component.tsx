import { Button } from "@/components/ui/button";
import { MessageSquare, Smartphone, Zap, Check } from "lucide-react";

import Link from "next/link";


export function WebBuilderSection() {
    return (
        <section className="relative py-20 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-purple-950/50 to-slate-950" />

            {/* Gradient orbs */}
            <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
            <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-linear-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

            <div className="relative max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left side - Content */}
                    <div className="text-white space-y-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 backdrop-blur-sm mb-4">
                                <Check className="w-4 h-4 text-emerald-400" />
                                <span className="text-emerald-300 text-sm">Phase 1 : Website Builder</span>
                            </div>

                            

                            <h2 className="mb-4 text-4xl md:text-5xl">
                            Build Your Website, 
                                <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                    Just by Describing It
                                </span>
                            </h2>

                            <p className="text-lg text-slate-300">
                                Fill out your brand card with your branding, target audience, and goals. Then shape your website through conversation, make updates instantly, and launch when you're ready—connect your domain or purchase one and go live. No Coding, no templates, <b>just pure creative freedom.</b>
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 shadow-lg">
                                    <MessageSquare className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white mb-1 text-lg">Chat-Based Building</h3>
                                    <p className="text-slate-400 text-sm">
                                        Describe your vision in plain English. Our AI understands and builds exactly what you need.
                                    </p>
                                </div>
                            </div>

                            {/* <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center shrink-0 shadow-lg">
                  <MousePointerClick className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white mb-1 text-lg">Point & Edit</h3>
                  <p className="text-slate-400 text-sm">
                    Click on any element to edit it directly. No complicated menus or settings to navigate.
                  </p>
                </div>
              </div> */}

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-linear-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg">
                                    <Smartphone className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white mb-1 text-lg">Mobile-First Design</h3>
                                    <p className="text-slate-400 text-sm">
                                        Every site is automatically optimized for mobile, tablet, and desktop. Preview in real-time.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-linear-to-br from-amber-500 to-orange-600 flex items-center justify-center shrink-0 shadow-lg">
                                    <Zap className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white mb-1 text-lg">Lightning Fast</h3>
                                    <p className="text-slate-400 text-sm">
                                        Get your website up and running in minutes. From idea to live site in record time.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link href="/get-started">
                                <Button
                                    size="lg"

                                    className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg shadow-purple-500/50 text-lg px-8"
                                >
                                    Try It Free
                                </Button>
                            </Link>
                            {/* <Button 
                size="lg"
                variant="outline"
                className="bg-white/5 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm text-lg px-8"
              >
                See Demo
              </Button> */}
                        </div>
                    </div>

                    {/* Right side - Visual */}
                    <div className="relative">
                        <div className="relative backdrop-blur-2xl bg-slate-900/60 border border-cyan-500/30 rounded-3xl p-8 shadow-2xl">
                            {/* Mock Browser Window */}
                            <div className="bg-slate-950/80 rounded-xl overflow-hidden border border-slate-700">
                                {/* Browser Header */}
                                <div className="bg-slate-800/50 px-4 py-3 flex items-center gap-2 border-b border-slate-700">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                    </div>
                                    <div className="flex-1 bg-slate-900 rounded px-3 py-1 text-xs text-slate-400">
                                        varakit.com/tools/builder
                                    </div>
                                </div>

                                {/* Chat Interface Preview */}
                                <div className="p-6 space-y-4">
                                    <div className="flex justify-start">
                                        <div className="bg-slate-800/80 text-slate-200 rounded-2xl px-4 py-3 max-w-[80%] text-sm border border-slate-700">
                                            Hello! I'm building your website. What changes would you like to make?
                                        </div>
                                    </div>

                                    <div className="flex justify-end">
                                        <div className="bg-linear-to-r from-cyan-500 to-purple-600 text-white rounded-2xl px-4 py-3 max-w-[80%] text-sm">
                                            Make the hero section more vibrant
                                        </div>
                                    </div>

                                    <div className="flex justify-start">
                                        <div className="bg-slate-800/80 text-slate-200 rounded-2xl px-4 py-3 max-w-[80%] text-sm border border-slate-700">
                                            Perfect! I've updated the hero section with brighter colors and added a gradient. ✨
                                        </div>
                                    </div>

                                    {/* Typing indicator */}
                                    <div className="flex justify-start">
                                        <div className="bg-slate-800/80 rounded-2xl px-4 py-3 border border-slate-700">
                                            <div className="flex gap-1">
                                                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                                                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                                                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating feature badges */}
                            <div className="absolute -top-4 -right-4 bg-linear-to-r from-emerald-500 to-green-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm flex items-center gap-2">
                                <Check className="w-4 h-4" />
                                Live Now
                            </div>

                            <div className="absolute -bottom-4 -left-4 bg-linear-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm">
                                Free to Try
                            </div>
                        </div>

                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-3xl -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
}