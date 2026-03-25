"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Globe,
  ArrowRight,
  Check,
  Sparkles,
  MessageSquare,
  Smartphone,
  Zap,
  Code,
  Palette,
  BarChart3,
  Shield
} from "lucide-react";
import Link from "next/link";

type BillingPeriod = "monthly" | "annual";



export default function AIWebBuilder() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");
  const [userId, setUserId] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  useEffect(() => {
    const storedUserId = localStorage.getItem('userId')
    setUserId(storedUserId)
    setIsLoaded(true)
  }, [])
  if (!isLoaded) {
    return null
  }
  const features = [
    {
      icon: MessageSquare,
      title: "Chat-Based Building",
      description: "Simply describe what you want in plain English. Our AI understands context and builds exactly what you need."
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Every website is automatically optimized for mobile, tablet, and desktop with real-time preview."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Get your website live in minutes. From concept to published site in record time."
    },
    {
      icon: Code,
      title: "Clean Code",
      description: "Modern, semantic HTML/CSS under the hood. Fast-loading and SEO-friendly by default."
    },
    {
      icon: Palette,
      title: "Brand Consistency",
      description: "AI maintains your brand colors, fonts, and style throughout your entire website."
    },
    {
      icon: BarChart3,
      title: "Built-in Analytics",
      description: "Track visitors, conversions, and performance with integrated analytics dashboard."
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "SSL encryption, automatic backups, and 99.9% uptime guarantee included."
    }
  ];

  const useCases = [
    {
      title: "Small Businesses",
      description: "Perfect for local shops, restaurants, and service providers who need a professional online presence fast.",
      examples: ["Coffee shops", "Salons", "Consulting firms", "Local stores"]
    },
    {
      title: "Freelancers & Creatives",
      description: "Showcase your portfolio and attract clients with a stunning, custom-designed website.",
      examples: ["Photographers", "Designers", "Writers", "Artists"]
    },
    {
      title: "Startups",
      description: "Launch your MVP quickly and iterate based on feedback without developer dependencies.",
      examples: ["SaaS products", "Apps", "New ventures", "Side projects"]
    },
    {
      title: "Agencies",
      description: "Build client websites 10x faster and manage multiple projects with ease.",
      examples: ["Marketing agencies", "Design studios", "Consultants", "Resellers"]
    }
  ];

  const plan = {
    name: "Starter",
    price: billingPeriod === "monthly" ? 50 : 45,
    description: "Perfect for small businesses just getting started",
    features: [
      "Chat-based builder",
      "Mobile responsive",
      "Setup for SEO services",
      "Custom domains",
      "SSL certificates",
      "24/7 hosting"
    ]
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-purple-950 to-slate-950" />

        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-linear-to-r from-emerald-500 to-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

        <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 backdrop-blur-sm">
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300 text-sm">Live Now</span>
              </div>

              <h1 className="text-white text-4xl md:text-5xl lg:text-6xl">
                <span className="bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                  AI Website Builder
                </span>
                <br />
                Chat Your Site Into Reality
              </h1>

              <p className="text-lg md:text-xl text-slate-300">
                Simply tell our AI what you want, and watch your website come to life in real-time.
                No coding, no templates, just pure creative freedom.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href='/get-started'>
                  <Button
                    size="lg"

                    className="bg-linear-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white border-0 shadow-lg shadow-emerald-500/50 text-lg px-8"
                  >
                    Try It Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                {/* <Button 
                  size="lg"
                  variant="outline"
                  className="bg-white/5 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm text-lg px-8"
                >
                  Watch Demo
                </Button> */}
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span className="text-slate-300 text-sm">No credit card</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span className="text-slate-300 text-sm">Live in 8 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span className="text-slate-300 text-sm">Cancel anytime</span>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="relative backdrop-blur-2xl bg-slate-900/60 border border-emerald-500/30 rounded-3xl p-8 shadow-2xl">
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
                      builder.varakit.com
                    </div>
                  </div>

                  {/* Chat Interface Preview */}
                  <div className="p-6 space-y-4 h-64">
                    <div className="flex justify-start">
                      <div className="bg-slate-800/80 text-slate-200 rounded-2xl px-4 py-3 max-w-[80%] text-sm border border-slate-700">
                        Hello! What kind of website would you like to create?
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="bg-linear-to-r from-emerald-500 to-cyan-600 text-white rounded-2xl px-4 py-3 max-w-[80%] text-sm">
                        A modern website for my coffee shop
                      </div>
                    </div>

                    <div className="flex justify-start">
                      <div className="bg-slate-800/80 text-slate-200 rounded-2xl px-4 py-3 max-w-[80%] text-sm border border-slate-700">
                        Perfect! I'm creating a warm, inviting website for your coffee shop. ☕
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-linear-to-r from-emerald-500 to-green-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Live Now
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950" />

        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-white text-4xl md:text-5xl mb-4">
              Powerful Features,{" "}
              <span className="bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                Simple Interface
              </span>
            </h2>
            <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto">
              Everything you need to create, customize, and launch professional websites
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="backdrop-blur-xl bg-slate-900/60 border border-slate-700 rounded-2xl p-6 hover:border-emerald-500/50 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500 to-cyan-600 flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="w-6 h-6 text-white" />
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
              Perfect For Every{" "}
              <span className="bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                Business Type
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((useCase, idx) => (
              <div
                key={idx}
                className="backdrop-blur-xl bg-slate-900/60 border border-slate-700 rounded-2xl p-8 hover:border-emerald-500/50 transition-all"
              >
                <h3 className="text-white text-2xl mb-3">{useCase.title}</h3>
                <p className="text-slate-300 mb-4">{useCase.description}</p>
                <div className="flex flex-wrap gap-2">
                  {useCase.examples.map((example, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-sm border border-emerald-500/30"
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

      {/* Pricing */}
      <section className="relative py-20">
        <div className="relative max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-white text-4xl md:text-5xl mb-4">
              Simple,{" "}
              <span className="bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                Transparent Pricing
              </span>
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              Try VaraKit risk-free and see what AI can do for your business.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-full p-2">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`px-6 py-2 rounded-full transition-all cursor-pointer ${billingPeriod === "monthly"
                  ? "bg-linear-to-r from-emerald-500 to-cyan-600 text-white"
                  : "text-slate-400 hover:text-white"
                  }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("annual")}
                className={`px-6 py-2 rounded-full transition-all cursor-pointer ${billingPeriod === "annual"
                  ? "bg-linear-to-r from-emerald-500 to-cyan-600 text-white"
                  : "text-slate-400 hover:text-white"
                  }`}
              >
                Annual
                <span className="ml-2 text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full">
                  Save 10%
                </span>
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative backdrop-blur-xl bg-slate-900/90 border-2 border-emerald-500/50 rounded-3xl p-8 max-w-md shadow-2xl shadow-emerald-500/20">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 bg-linear-to-br from-emerald-500 to-cyan-600">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white text-2xl mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-white text-5xl">${plan.price}</span>
                  <span className="text-slate-400 text-sm">/month</span>
                </div>
                {billingPeriod === "annual" && (
                  <p className="text-emerald-400 text-sm mt-2">
                    Billed annually
                  </p>
                )}
              </div>


              <Link href={`${userId ? '/tools' : '/get-started'}`}>

                <Button
                  className="w-full mb-4 bg-linear-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white border-0 shadow-lg"
                >
                  Start Free Trial
                </Button>
              </Link>

              {/* Free Trial Callout */}
              <div className="relative bg-linear-to-r from-emerald-500/20 to-cyan-500/20 border-2 border-emerald-400/50 rounded-xl p-4 mb-6 text-center shadow-lg shadow-emerald-500/20">
                <p className="text-emerald-300 font-bold text-lg">
                  FREE — $3 worth for 7 days
                </p>
                <p className="text-slate-300 text-sm mt-2">
                  Will need to upgrade if $3 or 7 days are used up, whichever comes first.
                </p>
              </div>

              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20">
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-3xl" />
            <div className="relative backdrop-blur-2xl bg-slate-900/90 border border-emerald-500/30 rounded-3xl p-12">
              <Globe className="w-16 h-16 mx-auto mb-6 text-emerald-400" />
              <h2 className="text-white text-4xl md:text-5xl mb-6">
                Ready to Build Your Website?
              </h2>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Join 10,000+ businesses who've already launched with VaraKit's AI Website Builder
              </p>
              <Link href={'/get-started'}>
                <Button
                  size="lg"
                  className="bg-linear-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white border-0 shadow-lg shadow-emerald-500/50 text-lg px-8"
                >
                  Start Building Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <p className="text-slate-400 text-sm mt-4">
                No credit card required • Free forever plan available
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}