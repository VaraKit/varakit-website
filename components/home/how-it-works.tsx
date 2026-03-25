"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, Sparkles } from "lucide-react";

const mockConversation = [
    { role: "user", message: "I need a website for my coffee shop" },
    { role: "bot", message: "Great! I'd love to help you create a website for your coffee shop. What's the name of your business?" },
    { role: "user", message: "It's called 'Brewed Awakening'" },
    { role: "bot", message: "Perfect! 'Brewed Awakening' - I love it! ☕ I'm creating a warm, inviting website that captures the essence of your coffee shop. What vibe are you going for? Modern, rustic, cozy?" },
];

export function HowItWorks() {
    const [messages, setMessages] = useState(mockConversation);
    const [inputValue, setInputValue] = useState("");

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newMessages = [
            ...messages,
            { role: "user", message: inputValue },
            { role: "bot", message: "Got it! I'm incorporating that into your design right now. Your website is taking shape beautifully! 🎨" }
        ];

        setMessages(newMessages);
        setInputValue("");
    };

    return (
        <section className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-slate-950 to-slate-900" />

            <div className="relative max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm mb-6">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <span className="text-cyan-300 text-sm">Experience It Live</span>
                    </div>
                    <h2 className="text-white mb-4 text-4xl md:text-5xl">
                        How Your Website <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Comes to Life</span>
                    </h2>
                    <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto">
                        Describe your business, your vision, and your goals, then shape your website in real time as it comes together.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        <div className="absolute inset-0 bg-linear-to-br from-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
                        <div className="relative backdrop-blur-2xl bg-slate-900/80 border border-cyan-500/30 rounded-3xl overflow-hidden shadow-2xl">
                            {/* Chat Header */}
                            <div className="bg-linear-to-r from-cyan-500/10 to-purple-500/10 border-b border-cyan-500/30 px-6 py-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white">VaraKit Faerie</h3>
                                    <p className="text-xs text-slate-400">Online • Building your dream website</p>
                                </div>
                            </div>

                            {/* Chat Messages */}
                            <div className="p-6 space-y-4 h-96 overflow-y-auto">
                                {messages.map((msg, idx) => (
                                    <div
                                        key={idx}
                                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                    >
                                        <div
                                            className={`max-w-[80%] rounded-2xl px-4 py-3 ${msg.role === "user"
                                                ? "bg-linear-to-r from-cyan-500 to-purple-600 text-white"
                                                : "bg-slate-800/80 text-slate-200 border border-slate-700"
                                                }`}
                                        >
                                            {msg.message}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Chat Input */}
                            <div className="border-t border-cyan-500/30 p-4 bg-slate-900/50">
                                <div className="flex gap-2">
                                    <Input
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                        placeholder="Describe your business or ask a question..."
                                        className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                                    />
                                    <Button
                                        onClick={handleSend}
                                        className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg"
                                    >
                                        <Send className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Steps */}
                    <div className="grid md:grid-cols-3 gap-6 mt-16">
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <span className="text-white text-2xl">1</span>
                            </div>
                            <h3 className="text-white mb-2">Fill Out Your Brand Card</h3>
                            <p className="text-slate-400 text-sm">Tell us about your business, vision, and goals</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <span className="text-white text-2xl">2</span>
                            </div>
                            <h3 className="text-white mb-2">VaraKit Builds Your Site</h3>
                            <p className="text-slate-400 text-sm">Your website comes together in minutes. Make updates and refine everything simply by chatting with your VaraKit Faerie.</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-linear-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <span className="text-white text-2xl">3</span>
                            </div>
                            <h3 className="text-white mb-2">Launch & Grow</h3>
                            <p className="text-slate-400 text-sm">Go live when you're ready and continue growing with VaraKit's marketing tools.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}