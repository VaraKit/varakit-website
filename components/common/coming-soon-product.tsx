"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    ArrowRight,
    Check,
    Sparkles,
    Bell,
    X,
    Loader,
    Share2,
    BarChart3,
    Zap,
    Brain,
    Palette,
    MessageSquare,
    Calendar,
    Bot,
    PieChart,
    Hash,
    Target,
    Users,
    Mail,
    CheckSquare,
    UserPlus,
    TrendingUp,
    Search,
    FileText,
    Link,
    Eye,
    DollarSign,
    Star,
    AlertCircle,
    ThumbsUp
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";


// Icon mapping for serializable icon names
const ICON_MAP = {
    share2: Share2,
    barchart: BarChart3,
    zap: Zap,
    brain: Brain,
    palette: Palette,
    sparkles: Sparkles,
    messagesquare: MessageSquare,
    calendar: Calendar,
    bot: Bot,
    piecechart: PieChart,
    hash: Hash,
    target: Target,
    users: Users,
    mail: Mail,
    checksquare: CheckSquare,
    userplus: UserPlus,
    trendingup: TrendingUp,
    search: Search,
    filetext: FileText,
    link: Link,
    eye: Eye,
    dollarsign: DollarSign,
    star: Star,
    alertcircle: AlertCircle,
    thumbsup: ThumbsUp,
} as const;

type IconName = keyof typeof ICON_MAP;

type Feature = {
    iconName: IconName;
    title: string;
    description: string;
};

type UseCase = {
    title: string;
    description: string;
    examples: string[];
};

type Stat = {
    value: string;
    label: string;
};

type ComingSoonProductProps = {
    id: string;
    iconName: IconName;
    title: string;
    gradient: string;
    description: string;
    longDescription: string;
    features: Feature[];
    useCases: UseCase[];
    stats: Stat[];
    expectedLaunch?: string;
};

export function ComingSoonProduct({
    id,
    iconName,
    title,
    gradient,
    description,
    longDescription,
    features,
    useCases,
    stats,
    expectedLaunch = "Q2 2025",
}: ComingSoonProductProps) {
    const [showNotifyDialog, setShowNotifyDialog] = useState(false);
    const [notifyEmail, setNotifyEmail] = useState("");
    const [isNotifying, setIsNotifying] = useState(false);

    const handleNotifyMe = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!notifyEmail || !notifyEmail.includes("@")) {
            toast.error("Please enter a valid email address");
            return;
        }

        setIsNotifying(true);
        try {
            const response = await fetch("/api/newsletter/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: notifyEmail }),
            });

            const data = await response.json();

            if (data.success) {
                toast.success("Thanks! We'll notify you when this launches.");
                setNotifyEmail("");
                setShowNotifyDialog(false);
            } else {
                toast.error(data.error || "Failed to subscribe");
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsNotifying(false);
        }
    };

    const Icon = ICON_MAP[iconName];

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-950 via-purple-950 to-slate-950">
            {/* Hero Section */}
            <section className="relative min-h-[70vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-purple-950 to-slate-950" />

                {/* Gradient orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
                <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-linear-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

                <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
                    {/* {onBack && (
            <button 
              onClick={onBack}
              className="mb-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Back to Products
            </button>
          )} */}

                    <div className="max-w-4xl mx-auto text-center space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 backdrop-blur-sm">
                            <Sparkles className="w-4 h-4 text-amber-400" />
                            <span className="text-amber-300 text-sm">Coming Soon</span>
                        </div>

                        <div className={`w-24 h-24 rounded-3xl bg-linear-to-br ${gradient} flex items-center justify-center mx-auto shadow-2xl`}>
                            <Icon className="w-12 h-12 text-white" />
                        </div>

                        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl">
                            {title}
                        </h1>

                        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
                            {longDescription}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Button
                                onClick={() => setShowNotifyDialog(true)}
                                size="lg"
                                className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg shadow-purple-500/50 text-lg px-8"
                            >
                                <Bell className="w-5 h-5 mr-2" />
                                Notify Me When Available
                            </Button>
                            {/* <Button 
                size="lg"
                variant="outline"
                className="bg-white/5 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm text-lg px-8"
              >
                View Roadmap
              </Button> */}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-8 max-w-2xl mx-auto">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="backdrop-blur-xl bg-slate-900/60 border border-slate-700 rounded-2xl p-4">
                                    <div className="text-white text-2xl mb-1">{stat.value}</div>
                                    <div className="text-slate-400 text-sm">{stat.label}</div>
                                </div>
                            ))}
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
        `}</style>
            </section>

            {/* Features Grid */}
            <section className="relative py-20">
                <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950" />

                <div className="relative max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-white text-4xl md:text-5xl mb-4">
                            What's{" "}
                            <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                Coming
                            </span>
                        </h2>
                        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto">
                            Powerful features designed to transform your marketing
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, idx) => {
                            const FeatureIcon = ICON_MAP[feature.iconName];
                            return (
                                <div
                                    key={idx}
                                    className="backdrop-blur-xl bg-slate-900/60 border border-slate-700 rounded-2xl p-6 hover:border-cyan-500/50 transition-all"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg`}>
                                        <FeatureIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-white text-lg mb-2">{feature.title}</h3>
                                    <p className="text-slate-400 text-sm">{feature.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="relative py-20">
                <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-purple-950/30 to-slate-950" />

                <div className="relative max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-white text-4xl md:text-5xl mb-4">
                            Built For{" "}
                            <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                Your Business
                            </span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {useCases.map((useCase, idx) => (
                            <div
                                key={idx}
                                className="backdrop-blur-xl bg-slate-900/60 border border-slate-700 rounded-2xl p-8 hover:border-cyan-500/50 transition-all"
                            >
                                <h3 className="text-white text-2xl mb-3">{useCase.title}</h3>
                                <p className="text-slate-300 mb-4">{useCase.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {useCase.examples.map((example, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm border border-cyan-500/30"
                                        >
                                            {example}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative py-20">
                <div className="relative max-w-4xl mx-auto px-4 text-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-linear-to-br from-cyan-500/20 to-purple-500/20 rounded-3xl blur-3xl" />
                        <div className="relative backdrop-blur-2xl bg-slate-900/90 border border-cyan-500/30 rounded-3xl p-12">
                            <Bell className="w-16 h-16 mx-auto mb-6 text-cyan-400" />
                            <h2 className="text-white text-4xl md:text-5xl mb-6">
                                Be First to Know
                            </h2>
                            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                                Join the waitlist and get early access when {title} launches.
                            </p>
                            <Button
                                size="lg"
                                onClick={() => setShowNotifyDialog(true)}
                                className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg shadow-purple-500/50 text-lg px-8"
                            >
                                <Bell className="w-5 h-5 mr-2" />
                                Notify Me
                            </Button>
                            <p className="text-slate-400 text-sm mt-4">
                                Be among the first users
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Notify Me Dialog */}
            {showNotifyDialog && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-700/50 rounded-2xl max-w-md w-full p-8 shadow-2xl relative">
                        <button
                            onClick={() => setShowNotifyDialog(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <h2 className="text-2xl font-bold text-white">Get Notified</h2>
                                <p className="text-slate-400">
                                    We'll let you know as soon as {title} launches
                                </p>
                            </div>

                            <form onSubmit={handleNotifyMe} className="space-y-4">
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={notifyEmail}
                                    onChange={(e) => setNotifyEmail(e.target.value)}
                                    className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                                    disabled={isNotifying}
                                />

                                <Button
                                    type="submit"
                                    disabled={isNotifying || !notifyEmail.trim()}
                                    className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg"
                                >
                                    {isNotifying ? (
                                        <>
                                            <Loader className="w-4 h-4 mr-2 animate-spin" />
                                            Subscribing...
                                        </>
                                    ) : (
                                        <>
                                            <Bell className="w-4 h-4 mr-2" />
                                            Notify Me
                                        </>
                                    )}
                                </Button>
                            </form>

                            <p className="text-xs text-slate-500 text-center">
                                We respect your privacy. Unsubscribe at any time.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}