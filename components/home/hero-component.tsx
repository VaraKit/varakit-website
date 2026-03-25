"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Target, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Hero() {
    const playerRef = useRef<HTMLIFrameElement>(null);
    const [isMuted, setIsMuted] = useState(false);
    const [volume, setVolume] = useState(0.15);
    const playerInstance = useRef<any>(null);

    useEffect(() => {
        // Load Vimeo Player SDK
        const script = document.createElement("script");
        script.src = "https://player.vimeo.com/api/player.js";
        script.async = true;
        script.onload = () => {
            if (playerRef.current && (window as any).Vimeo) {
                const player = new (window as any).Vimeo.Player(playerRef.current);
                playerInstance.current = player;

                // Set initial volume to 15%
                player.setVolume(0.15);
                player.play();
            }
        };
        document.body.appendChild(script);

        return () => {
            script.remove();
        };
    }, []);

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        setIsMuted(newVolume === 0);
        if (playerInstance.current) {
            playerInstance.current.setVolume(newVolume);
        }
    };

    const toggleMute = () => {
        if (playerInstance.current) {
            if (isMuted) {
                playerInstance.current.setVolume(0.15);
                setVolume(0.15);
                setIsMuted(false);
            } else {
                playerInstance.current.setVolume(0);
                setVolume(0);
                setIsMuted(true);
            }
        }
    };

    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-purple-950 to-slate-950" />

            {/* Gradient orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-linear-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
            <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-linear-to-r from-fuchsia-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

            <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left side - Content (appears second on mobile, first on desktop) */}
                    <div className="space-y-8 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm">
                            <Sparkles className="w-4 h-4 text-cyan-400" />
                            <span className="text-cyan-300 text-sm">Built for modern business owners</span>
                        </div>

                        <h1 className="text-white mb-6 text-4xl md:text-5xl lg:text-6xl">
                            Your Business.{" "}
                            <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                Your Brand. Your Control.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0">
                        From websites to full brand growth, VaraKit gives you the tools to build, launch, and manage your business online—without delays, high costs, or relying on anyone else.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                            <Link href="/get-started">
                                <Button
                                    size="lg"
                                    className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg shadow-purple-500/50 text-lg px-8"
                                >
                                    Get Started Free
                                </Button>
                            </Link>
                        </div>

                        {/* Feature highlights */}
                        <div className="grid sm:grid-cols-3 gap-4 pt-8">
                            <div className="backdrop-blur-xl bg-slate-900/60 border border-cyan-500/30 rounded-2xl p-4 hover:border-cyan-500/50 transition-colors">
                                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-3 shadow-lg mx-auto lg:mx-0">
                                    <Zap className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="text-white text-sm font-medium mb-1">Built Fast</h3>
                                <p className="text-slate-400 text-xs">Launch your website in minutes, not weeks.</p>
                            </div>

                            <div className="backdrop-blur-xl bg-slate-900/60 border border-purple-500/30 rounded-2xl p-4 hover:border-purple-500/50 transition-colors">
                                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center mb-3 shadow-lg mx-auto lg:mx-0">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="text-white text-sm font-medium mb-1">Fully Yours</h3>
                                <p className="text-slate-400 text-xs">Customize everything to match your brand and goals.</p>
                            </div>

                            <div className="backdrop-blur-xl bg-slate-900/60 border border-fuchsia-500/30 rounded-2xl p-4 hover:border-fuchsia-500/50 transition-colors">
                                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center mb-3 shadow-lg mx-auto lg:mx-0">
                                    <Target className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="text-white text-sm font-medium mb-1">No Back & Forth</h3>
                                <p className="text-slate-400 text-xs">Make changes instantly, creative control completely in your hands.</p>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Video (appears first on mobile due to flex-col-reverse, second on desktop) */}
                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/20 border border-white/10">
                            <div className="aspect-video">
                                <iframe
                                    ref={playerRef}
                                    src="https://player.vimeo.com/video/1153426920?autoplay=1&loop=1&background=0&muted=0&title=0&byline=0&portrait=0"
                                    className="w-full h-full"
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>

                            {/* Volume Controls */}
                            <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-full px-3 py-2">
                                <button
                                    onClick={toggleMute}
                                    className="text-white hover:text-cyan-400 transition-colors"
                                    aria-label={isMuted ? "Unmute" : "Mute"}
                                >
                                    {isMuted ? (
                                        <VolumeX className="w-5 h-5" />
                                    ) : (
                                        <Volume2 className="w-5 h-5" />
                                    )}
                                </button>
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={volume}
                                    onChange={handleVolumeChange}
                                    className="w-20 h-1 accent-cyan-500 cursor-pointer"
                                    aria-label="Volume"
                                />
                            </div>
                        </div>

                        {/* Decorative glow */}
                        <div className="absolute -inset-4 bg-linear-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl -z-10" />
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
        </section>
    );
}