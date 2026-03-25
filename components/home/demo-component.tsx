import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export function Demo() {
    return (
        <section className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-slate-900 to-slate-950" />

            {/* Subtle gradient orbs */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

            {/* <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-purple-950/30 to-slate-950" /> */}

            {/* Gradient orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-linear-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

            <div className="relative max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left side - Content */}
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm">
                            <Sparkles className="w-4 h-4 text-cyan-400" />
                            <span className="text-cyan-300 text-sm">See It In Action</span>
                        </div>

                        <h2 className="text-white text-4xl md:text-5xl">
                            See How the Website Builder{" "}
                            <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                Process Works
                            </span>
                        </h2>

                        <p className="text-slate-300 text-lg md:text-xl">
                            See how a professional website comes together with VaraKit—from your brand card, to conversation, to a fully built site in minutes.
                        </p>

                        <ul className="space-y-3">
                            {[
                                "Start with your brand card and vision",
                                "Shape your website through conversation",
                                "See updates happen in real time",
                                "Designed to support your growth from the start",
                                "Launch when you're ready"
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-slate-300">
                                    <div className="w-6 h-6 rounded-full bg-linear-to-br from-cyan-500 to-purple-600 flex items-center justify-center shrink-0">
                                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <Link href="/get-started">
                            <Button
                                size="lg"
                                className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg shadow-purple-500/50 text-lg"
                            >
                                Start Building
                            </Button>
                        </Link>
                    </div>

                    {/* Right side - Video */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-linear-to-br from-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
                        <div className="relative backdrop-blur-xl bg-slate-900/80 border border-cyan-500/30 rounded-3xl overflow-hidden shadow-2xl">
                            <div className="aspect-video">
                                <iframe
                                    src="https://player.vimeo.com/video/1153431121?title=0&byline=0&portrait=0"
                                    className="w-full h-full"
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>

                            {/* Video info bar */}
                            <div className="p-4 border-t border-slate-700 bg-slate-900/50">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="text-white text-sm">Creating a Website with VaraKit AI</h4>
                                        <p className="text-slate-400 text-xs">Watch the full process from start to finish</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}