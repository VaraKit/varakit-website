
"use client";
import { useEffect, useState } from "react";
import { Globe, Share2, TrendingUp, Users, BarChart3, Star, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type BillingPeriod = "monthly" | "annual";

export default function PricingPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    setUserId(storedUserId);
    setIsLoaded(true);
  }, []);

  if (!isLoaded) return null;

  const services = [
    {
      icon: Globe,
      title: "AI Web Builder",
      status: "Live Now",
      statusColor: "from-emerald-500 to-green-600",
      description: "Create stunning, professional websites in minutes with AI-powered design and content generation",
      features: ["Chat-based builder", "Mobile responsive", "SEO optimized"],
      href: "/get-started",
      monthlyPrice: 50,
      annualPrice: 45,
      cta: "Start 7 Day Trial"
    },
    {
      icon: Share2,
      title: "Social Media Management",
      status: "Coming Soon",
      statusColor: "from-cyan-500 to-blue-600",
      description: "Automate your social media presence across all platforms with AI-generated content and scheduling",
      features: ["Auto-posting", "Content calendar", "AI captions", "Analytics"],
      href: "/get-started",
    },
    {
      icon: TrendingUp,
      title: "SEO Automation",
      status: "Coming Soon",
      statusColor: "from-purple-500 to-pink-600",
      description: "Boost your search rankings with automated SEO optimization and keyword targeting",
      features: ["Keyword research", "On-page SEO", "Backlink tracking", "SERP monitoring"],
      href: "/get-started",
    },
    {
      icon: Users,
      title: "CRM & Lead Management",
      status: "Coming Soon",
      statusColor: "from-orange-500 to-red-600",
      description: "Manage customer relationships and nurture leads with intelligent automation",
      features: ["Contact management", "Pipeline tracking", "Email sequences", "Lead scoring"],
      href: "/get-started",
    },
    {
      icon: BarChart3,
      title: "SEM & Advertising",
      status: "Coming Soon",
      statusColor: "from-indigo-500 to-purple-600",
      description: "Optimize your ad campaigns across Google, Facebook, and other platforms with AI",
      features: ["Campaign management", "A/B testing", "Budget optimization", "ROI tracking"],
      href: "/get-started",
    },
    {
      icon: Star,
      title: "Reputation Management",
      status: "Coming Soon",
      statusColor: "from-pink-500 to-rose-600",
      description: "Monitor and manage your online reputation with automated review responses",
      features: ["Review monitoring", "AI responses", "Sentiment analysis", "Brand alerts"],
      href: "/get-started",
    }
  ];

  return (
    <section id="products" className="relative py-20 overflow-hidden">
      {/* Background */}
      {/* <div className="absolute inset-0 bg-linear-to-b z-[-1] from-slate-950 via-slate-900 to-slate-950" /> */}

      {/* Gradient orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-linear-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 text-sm">Complete Marketing Suite</span>
          </div>

          <h2 className="text-white text-4xl md:text-5xl">
            Everything You Need to{" "}
            <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Dominate Online
            </span>
          </h2>

          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
            VaraKit is building the most comprehensive AI marketing platform. Start with our AI Web Builder and get ready for a complete ecosystem of intelligent marketing tools.
          </p>
        </div>

        {/* Services Carousel (mobile) / Grid (desktop) */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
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

      </div>



      <div className="mt-20 text-center ">
        {/* <div className="absolute inset-0 bg-linear-to-b z-[-1] from-slate-950 via-slate-900 to-slate-950" /> */}
        <h2 className="text-white mb-4">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-xl p-6 text-left">
            <h3 className="text-white mb-2">Can I change plans later?</h3>
            <p className="text-slate-400">
              Absolutely! You can upgrade or downgrade your plan at any time.
            </p>
          </div>
          <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-xl p-6 text-left">
            <h3 className="text-white mb-2">What payment methods do you accept?</h3>
            <p className="text-slate-400">
              We accept all major credit cards, PayPal, and can set up ACH transfers for Enterprise customers.
            </p>
          </div>
          <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-xl p-6 text-left">
            <h3 className="text-white mb-2">Is there a setup fee?</h3>
            <p className="text-slate-400">
              No setup fees, ever. You only pay for the plan you choose.
            </p>
          </div>
          <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-xl p-6 text-left">
            <h3 className="text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-slate-400">
              Yes, you can cancel your subscription at any time. No long-term contracts or cancellation fees.
            </p>
          </div>
        </div>
      </div>

    </section>

  )
}

function ServiceCard({ service }: { service: any }) {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");
  const price = billingPeriod === "monthly" ? service.monthlyPrice : service.annualPrice;
  const isLive = service.status === "Live Now";
  const Icon = service.icon;
  const cta = service?.cta || "Get Started";

  const discount = service.monthlyPrice && service.annualPrice
    ? Math.round(((service.monthlyPrice - service.annualPrice) / service.monthlyPrice) * 100)
    : 0;

  const CardContent = (
    <>
      {/* Status Badge */}
      <div className="absolute top-4 right-4 focus:outline-hidden">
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
      <p className="text-slate-300 text-sm mb-4 leading-relaxed">{service.description}</p>

      {/* Individual Billing Toggle for Live items */}
      {isLive && service.monthlyPrice && (
        <div className="mb-6">
          <div className="inline-flex items-center bg-slate-950/50 rounded-full p-1 border border-slate-800/50">
            <button
              onClick={(e) => {
                e.preventDefault();
                setBillingPeriod("monthly");
              }}
              className={`px-4 py-1.5 rounded-full text-[10px] font-medium transition-all ${billingPeriod === "monthly"
                ? "bg-linear-to-r from-cyan-500 to-purple-600 text-white shadow-lg"
                : "text-slate-400 hover:text-white"
                }`}
            >
              Monthly
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                setBillingPeriod("annual");
              }}
              className={`px-4 py-1.5 rounded-full text-[10px] font-medium transition-all relative ${billingPeriod === "annual"
                ? "bg-linear-to-r from-cyan-500 to-purple-600 text-white shadow-lg"
                : "text-slate-400 hover:text-white"
                }`}
            >
              Annual
              {discount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[8px] px-1.5 py-0.5 rounded-full shadow-lg">
                  -{discount}%
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Price */}
      {price && (
        <div className="mb-6 h-12 flex flex-col justify-end">
          <div className="flex items-baseline gap-1">
            <span className="text-white text-3xl font-bold">${price}</span>
            <span className="text-slate-400 text-sm">/month</span>
          </div>
          {billingPeriod === "annual" && (
            <div className="text-emerald-400 text-[10px] font-medium mt-1">
              Billed annually
            </div>
          )}
        </div>
      )}

      {/* Features */}
      <ul className="space-y-2 mb-6 flex-1">
        {service.features.map((feature: string, idx: number) => (
          <li key={idx} className="flex items-start gap-2 text-slate-400 text-xs">
            <CheckCircle2 className={`w-3 h-3 shrink-0 mt-0.5 ${isLive ? "text-emerald-400" : "text-slate-600"}`} />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA Button for Live services */}
      {isLive && (
        <Button
          size="sm"
          className="w-full bg-linear-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white border-0 shadow-md transform active:scale-95 transition-transform"
        >
          {cta}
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

  const cardClasses = `relative backdrop-blur-xl bg-slate-900/60 border rounded-2xl p-6 transition-all duration-300 shrink-0 w-[85vw] md:w-auto snap-center flex flex-col ${isLive
    ? "border-emerald-500/50 hover:border-emerald-500 shadow-lg shadow-emerald-500/20 cursor-pointer"
    : "border-slate-700/50 hover:border-slate-600"
    }`;

  if (isLive && service.href) {
    return (
      <Link href={service.href} className={cardClasses}>
        {CardContent}
      </Link>
    );
  }

  return <div className={cardClasses}>{CardContent}</div>;
}
