"use client";
import { useState } from "react";
import { ChevronDown, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
    {
        question: "How does VaraKit's website builder work?",
        answer: "VaraKit guides you through building your website based on your brand, goals, and vision. You start by filling out your brand card, then shape your site through conversation—making updates and refinements in real time until it's exactly how you want it."
    },
    {
        question: "How long does it take to build a website?",
        answer: "Most websites come together in minutes. You can continue refining and customizing your site at any time, so you're never locked into a final version."
    },
    {
        question: "Can I customize my website after it's built?",
        answer: "Yes. You have full control over your website at all times. You can update content, adjust layouts, and make changes whenever you need—simply by describing what you want."
    },
    {
        question: "Do I need technical skills to use VaraKit?",
        answer: "No. VaraKit is designed to be intuitive and easy to use. You don't need any coding or technical experience to build and manage your website."
    },
    {
        question: "What's included in the free trial?",
        answer: "The free trial gives you access to the Website Builder so you can experience how VaraKit works. You can create your site, explore the platform, and see if it's the right fit before committing."
    },
    {
        question: "Can I use my own domain name?",
        answer: "Yes. You can connect your existing domain or purchase a new one directly through VaraKit when you're ready to go live."
    },
    {
        question: "What other features are coming to VaraKit?",
        answer: "VaraKit is designed as a complete platform for your business. In addition to the Website Builder, upcoming features include tools for social media, SEO, advertising, customer management, and more—all built to work together in one place."
    },
    {
        question: "Is my data secure with VaraKit?",
        answer: "Yes. Your data is securely stored and protected. VaraKit is built with modern security practices to ensure your information and your business are safe."
    },
    {
        question: "Will my website look like everyone else's?",
        answer: "No. Every website is built around your brand, your content, and your goals. VaraKit is designed to create unique, tailored websites—not generic templates."
    }
];

const topicOptions = [
    "Technical Issues",
    "Billing Inquiries",
    "Account Questions",
    "General"
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [showContactForm, setShowContactForm] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
    const [topicsDropdownOpen, setTopicsDropdownOpen] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);

    const toggleTopic = (topic: string) => {
        setSelectedTopics(prev =>
            prev.includes(topic)
                ? prev.filter(t => t !== topic)
                : [...prev, topic]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the form data to your backend
        console.log("Form submitted:", { ...formData, topics: selectedTopics });
        setFormSubmitted(true);
        setTimeout(() => {
            setShowContactForm(false);
            setFormSubmitted(false);
            setFormData({ name: "", email: "", message: "" });
            setSelectedTopics([]);
        }, 3000);
    };

    return (
        <section className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-slate-950 to-slate-900" />

            <div className="relative max-w-4xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-white mb-4 text-4xl md:text-5xl">
                        Frequently Asked{" "}
                        <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                            Questions
                        </span>
                    </h2>
                    <p className="text-slate-300 text-lg md:text-xl">
                        Got questions? We've got answers.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <div
                            key={idx}
                            className="backdrop-blur-xl bg-slate-900/60 border border-slate-700 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-colors"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-800/50 transition-colors"
                            >
                                <span className="text-white pr-4">{faq.question}</span>
                                <ChevronDown
                                    className={`w-5 h-5 text-cyan-400 shrink-0 transition-transform ${openIndex === idx ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {openIndex === idx && (
                                <div className="px-6 pb-5 pt-0">
                                    <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-12">
                    {!showContactForm ? (
                        <div className="text-center">
                            <p className="text-slate-400 mb-4">Still have questions?</p>
                            <button
                                onClick={() => setShowContactForm(true)}
                                className="text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                            >
                                Contact our support team →
                            </button>
                        </div>
                    ) : (
                        <div className="backdrop-blur-xl bg-slate-900/60 border border-cyan-500/30 rounded-2xl p-6 max-w-lg mx-auto">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-white text-lg font-semibold">Contact Support</h3>
                                <button
                                    onClick={() => setShowContactForm(false)}
                                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {formSubmitted ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                        <Send className="w-8 h-8 text-emerald-400" />
                                    </div>
                                    <h4 className="text-white text-lg mb-2">Message Sent!</h4>
                                    <p className="text-slate-400">We'll get back to you as soon as possible.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-slate-300 text-sm mb-2">Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-slate-300 text-sm mb-2">Email</label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                    <div className="relative">
                                        <label className="block text-slate-300 text-sm mb-2">Topic(s)</label>
                                        <button
                                            type="button"
                                            onClick={() => setTopicsDropdownOpen(!topicsDropdownOpen)}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-left flex items-center justify-between cursor-pointer hover:border-slate-600 transition-colors"
                                        >
                                            <span className={selectedTopics.length > 0 ? "text-white" : "text-slate-500"}>
                                                {selectedTopics.length > 0
                                                    ? selectedTopics.join(", ")
                                                    : "Select topic(s)"}
                                            </span>
                                            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${topicsDropdownOpen ? "rotate-180" : ""}`} />
                                        </button>

                                        {topicsDropdownOpen && (
                                            <div className="absolute z-10 w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-xl">
                                                {topicOptions.map((topic) => (
                                                    <label
                                                        key={topic}
                                                        className="flex items-center gap-3 px-4 py-3 hover:bg-slate-700/50 cursor-pointer transition-colors"
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={selectedTopics.includes(topic)}
                                                            onChange={() => toggleTopic(topic)}
                                                            className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-0 cursor-pointer"
                                                        />
                                                        <span className="text-slate-300 text-sm">{topic}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-slate-300 text-sm mb-2">Message</label>
                                        <textarea
                                            required
                                            rows={4}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                                            placeholder="How can we help you?"
                                        />
                                    </div>
                                    <Button
                                        type="submit"
                                        className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0"
                                    >
                                        <Send className="w-4 h-4 mr-2" />
                                        Send Message
                                    </Button>
                                </form>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}