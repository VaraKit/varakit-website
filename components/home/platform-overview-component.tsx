import { Globe, Share2, TrendingUp, Users, BarChart3, Star, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface PlatformOverviewProps {
    onGetStarted?: () => void;
}

export function PlatformOverview({ onGetStarted }: PlatformOverviewProps = {}) {
    const services = [
        {
            icon: Globe,
            title: "Website Builder",
            status: "Live Now",
            statusColor: "from-emerald-500 to-green-600",
            description: "Create a professional website built around your brand, designed to launch quickly and grow with your business.",
            features: ["Chat-based builder", "Point & edit", "Mobile responsive", "SEO optimized"],
            href: "/ai-web-builder"
        },
        {
            icon: Share2,
            title: "Social Media Management",
            status: "Coming Soon",
            statusColor: "from-cyan-500 to-blue-600",
            description: "Plan, Create, and manage your content in one place, with tools designed to keep your brand consistent, active, and up-to-date with all marketing trends",
            features: ["Strategy based around your brand and goals", "Auto-Posting", "Content Calendar", "Keyword Captions", "Analytics"],
            href: "/social-media"
        },
        {
            icon: TrendingUp,
            title: "SEO",
            status: "Coming Soon",
            statusColor: "from-purple-500 to-pink-600",
            description: "Improve your visibility and help the right customers find your business through structured, ongoing improvements.",
            features: ["Keyword research", "On-page SEO", "Backlink tracking", "SERP monitoring"],
            href: "/seo"
        },
        {
            icon: Users,
            title: "CRM & Lead Management",
            status: "Coming Soon",
            statusColor: "from-orange-500 to-red-600",
            description: "Organize your leads, track conversations, and build stronger relationships with your customers over time.",
            features: ["Contact and lead tracking", "Organized pipelines", "Follow-ups and communication history", "Lead insights and activity tracking"],
            href: "/crm"
        },
        {
            icon: BarChart3,
            title: "Advertising & Campaigns",
            status: "Coming Soon",
            statusColor: "from-indigo-500 to-purple-600",
            description: "Plan, launch, and manage campaigns designed to reach the right audience and drive real results.",
            features: ["Campaign planning and management", "Audience targeting", "Performance tracking", "Budget and spend insights"],
            href: "/sem"
        },
        {
            icon: Star,
            title: "Reputation Management",
            status: "Coming Soon",
            statusColor: "from-pink-500 to-rose-600",
            description: "Monitor and strengthen how your business is seen online, from reviews to overall brand perception all in one place.",
            features: ["Review monitoring", "Customer feedback tracking", "Brand sentiment insights", "Alerts and activity updates"],
            href: "/reputation"
        }
    ];

    return (
        <section id="products" className="relative py-20 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950" />

            {/* Gradient orbs */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-linear-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

            <div className="relative max-w-7xl mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-12 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <span className="text-cyan-300 text-sm">Complete Marketing Suite</span>
                    </div>

                    <h2 className="text-white text-4xl md:text-5xl">
                    One Platform.{" "}
                        <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                        Built for Your Business to Grow.
                        </span>
                    </h2>

                    <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
                    VaraKit was built for business owners to take full control of their brand, creatives, and marketing—with the support to guide them every step of the way. Start with our Web Builder today.

                    </p>
                </div>

                {/* Services Carousel (mobile) / Grid (desktop) */}
                <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const isLive = service.status === "Live Now";

                        const CardContent = (
                            <>
                                {/* Status Badge */}
                                <div className="absolute top-4 right-4">
                                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${isLive
                                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                        : "bg-slate-800/80 text-slate-400 border border-slate-700"
                                        }`}>
                                        {isLive && <CheckCircle2 className="w-3 h-3" />}
                                        {service.status}
                                    </span>
                                </div>

                                {/* Icon */}
                                <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${service.statusColor} flex items-center justify-center mb-4 shadow-lg ${!isLive && "opacity-50"
                                    }`}>
                                    <Icon className="w-7 h-7 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="text-white text-xl mb-2">{service.title}</h3>
                                <p className="text-slate-300 text-sm mb-4">{service.description}</p>

                                {/* Features */}
                                <ul className="space-y-2 mb-4">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-slate-400 text-xs">
                                            <div className={`w-1 h-1 rounded-full ${isLive ? "bg-emerald-400" : "bg-slate-600"}`} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button for Live services */}
                                {isLive && (
                                    <Button
                                        size="sm"
                                        className="w-full bg-linear-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white border-0 shadow-md"
                                    >
                                        Try It Now Free →
                                    </Button>
                                )}

                                {/* Coming Soon Overlay */}
                                {!isLive && (
                                    <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] rounded-2xl flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                        <span className="text-white text-sm px-4 py-2 bg-slate-800/80 rounded-lg border border-slate-700">
                                            Coming Soon
                                        </span>
                                    </div>
                                )}
                            </>
                        );

                        const cardClasses = `relative backdrop-blur-xl bg-slate-900/60 border rounded-2xl p-6 transition-all duration-300 shrink-0 w-[85vw] md:w-auto snap-center ${isLive
                            ? "border-emerald-500/50 hover:border-emerald-500 shadow-lg shadow-emerald-500/20 cursor-pointer"
                            : "border-slate-700/50 hover:border-slate-600"
                            }`;

                        // Wrap Live cards in Link
                        if (isLive && service.href) {
                            return (
                                <Link
                                    key={index}
                                    href={service.href}
                                    className={cardClasses}
                                >
                                    {CardContent}
                                </Link>
                            );
                        }

                        return (
                            <div
                                key={index}
                                className={cardClasses}
                            >
                                {CardContent}
                            </div>
                        );
                    })}
                </div>

                {/* Scroll indicator for mobile */}
                <div className="flex justify-center gap-2 mt-4 md:hidden">
                    {services.map((_, index) => (
                        <div
                            key={index}
                            className="w-2 h-2 rounded-full bg-slate-600"
                        />
                    ))}
                </div>

                {/* Call to Action */}
                <div className="mt-16 text-center">
                    <div className="inline-block backdrop-blur-xl bg-slate-900/60 border border-cyan-500/30 rounded-2xl p-8">
                        <h3 className="text-white text-2xl mb-3">
                            Start Building Your Website and Go Live Today
                        </h3>
                        <p className="text-slate-300 mb-6 max-w-2xl">
                            Get started for free and create a website built around your brand. Expand into more tools as your business grows.
                        </p>
                        <Link href="/get-started">
                            <Button
                                size="lg"
                                onClick={onGetStarted}
                                className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg mb-4"
                            >
                                <Sparkles className="w-5 h-5 mr-2" />
                                Get Started Free
                            </Button>
                        </Link>
                        <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            No credit card required
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}