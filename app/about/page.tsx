"use client";

import { Sparkles, Brain, Zap, Target, Users, ArrowRight, Heart, Rocket, Smile, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function AboutPage() {
  const targetAudience = [
    {
      title: "Entrepreneurs & Startups",
      description: "Launch and scale your business with professional marketing tools that don't require a marketing degree or a big budget.",
      icon: Rocket,
      iconColor: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20"
    },
    {
      title: "Small Business Owners",
      description: "Manage all your marketing efforts in one place, saving time and money while reaching more customers effectively.",
      icon: Users,
      iconColor: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20"
    },
    {
      title: "Marketing Professionals",
      description: "Supercharge your workflow with AI-powered tools that handle routine tasks, letting you focus on strategy and creativity.",
      icon: Sparkles,
      iconColor: "text-rose-400",
      bgColor: "bg-rose-500/10",
      borderColor: "border-rose-500/20"
    }
  ];

  const coreValues = [
    {
      title: "Innovation",
      description: "Constantly pushing boundaries with cutting-edge AI technology",
      icon: Sparkles,
      color: "bg-cyan-500/10",
      iconColor: "text-cyan-400"
    },
    {
      title: "Accessibility",
      description: "Making powerful tools available to businesses of all sizes",
      icon: Heart,
      color: "bg-purple-500/10",
      iconColor: "text-purple-400"
    },
    {
      title: "Customer-First",
      description: "Every decision starts with understanding our users' needs",
      icon: Users,
      color: "bg-rose-500/10",
      iconColor: "text-rose-400"
    },
    {
      title: "Simplicity",
      description: "Complex technology delivered through intuitive experiences",
      icon: Rocket,
      color: "bg-emerald-500/10",
      iconColor: "text-emerald-400"
    }
  ];

  const founders = [
    {
      name: "Gabriella Wilson-Rytting",
      role: "Co-Founder & CEO",
      badgeColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      bio: [
        "Gabriella brings over a decade of experience in digital marketing and business development to VaraKit. Her vision of making enterprise-level marketing tools accessible to everyone stems from her work with hundreds of small businesses struggling to compete in the digital landscape.",
        "With a background in brand strategy and customer experience, Gabriella leads VaraKit's mission to create intuitive, powerful tools that anyone can use. She believes that great marketing shouldn't require a computer science degree, and that belief drives every product decision at VaraKit."
      ],
      image: "/images/team/gabriella.jpeg"
    },
    {
      name: "Marlon Sarmiento",
      role: "Co-Founder & CTO",
      badgeColor: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
      bio: [
        "Marlon is a technology innovator with deep expertise in AI, machine learning, and scalable platform architecture. His passion for leveraging cutting-edge technology to solve real-world business problems led him to co-found VaraKit and build its revolutionary AI-powered marketing platform.",
        "With a track record of building successful SaaS products, Marlon oversees VaraKit's technical vision and product development. He's committed to ensuring that advanced AI capabilities are packaged in ways that feel natural and effortless to every user."
      ],
      image: "/images/team/marlon.jpeg"
    }
  ];

  const coreTeam = [
    {
      name: "Arjun",
      role: "Lead Developer",
      icon: Users,
      iconColor: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      image: "/images/team/arjun.jpeg",
      bio: "Arjun is the technical force behind VaraKit's innovative features. As our lead developer, he transforms complex AI capabilities into seamless user experiences, ensuring every feature works flawlessly across all devices."
    },
    {
      name: "Aneesh",
      role: "Team Member",
      icon: Users,
      iconColor: "text-blue-400",
      bgColor: "bg-blue-500/10",
      image: "/images/team/aneesh.jpeg",
      bio: "Aneesh brings valuable expertise to VaraKit, contributing to our mission of making marketing technology accessible to everyone. Stay tuned for more about Aneesh's role as our team continues to grow!"
    }
  ];

  return (






    <div className="min-h-screen bg-linear-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-purple-950 to-slate-950" />

        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-linear-to-r from-emerald-500 to-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

        <div className="relative max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300 text-sm">About VaraKit</span>
            </div>

            <h2 className="py-2 bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent text-4xl md:text-5xl max-w-4xl mx-auto">
              Empowering Businesses with AI-Powered Marketing
            </h2>

            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
              VaraKit is revolutionizing how businesses approach digital marketing by combining cutting-edge AI technology with intuitive design, making professional marketing accessible to everyone.
            </p>
          </div>


        </div>
      </section>

      {/* Why We Started VaraKit Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative backdrop-blur-2xl bg-slate-900/30 border border-white/5 rounded-[3rem] p-10 md:p-20 shadow-2xl overflow-hidden">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                <Heart className="w-8 h-8 text-purple-400" />
              </div>
              <div className="space-y-10">
                <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight">Why We Started VaraKit</h2>
                <div className="space-y-8 text-slate-300 text-xl leading-relaxed font-light">
                  <p>
                    We founded VaraKit because we witnessed too many talented entrepreneurs and small businesses struggle with the complexity and cost of modern marketing tools. Traditional marketing platforms are fragmented, expensive, and require technical expertise that many business owners simply don't have time to develop.
                  </p>
                  <p>
                    Our mission is to democratize marketing technology. We believe that every business, regardless of size or budget, deserves access to powerful AI-driven marketing tools that were once only available to large enterprises with dedicated teams and massive budgets.
                  </p>
                  <p>
                    By bringing together website building, social media management, SEO, CRM, advertising, and reputation management into one unified, AI-powered platform, we're not just simplifying marketing—we're transforming it into something anyone can master.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who VaraKit Is For Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 mb-8 shadow-[0_0_30px_rgba(34,211,238,0.1)]">
            <Target className="w-8 h-8 text-cyan-400" />
          </div>
          <h2 className="text-white text-5xl md:text-7xl font-bold mb-8 tracking-tight">Who VaraKit Is For</h2>
          <p className="text-slate-400 text-xl max-w-4xl mx-auto leading-relaxed font-light mb-20">
            VaraKit is designed for anyone who wants to grow their business online without the complexity and cost of traditional marketing tools.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {targetAudience.map((item, idx) => (
              <div key={idx} className="group relative p-12 rounded-[3.5rem] bg-slate-900/20 border border-white/5 backdrop-blur-md transition-all duration-500 hover:bg-slate-900/40 hover:border-white/10 text-left">
                <div className={`w-20 h-20 rounded-full ${item.bgColor} border ${item.borderColor} flex items-center justify-center mb-10 transition-transform group-hover:scale-110 shadow-[0_0_30px_rgba(255,255,255,0.05)]`}>
                  <item.icon className={`w-10 h-10 ${item.iconColor}`} />
                </div>
                <h3 className="text-white text-2xl font-bold mb-6 tracking-tight">{item.title}</h3>
                <p className="text-slate-400 text-lg leading-relaxed font-light">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Co-Founders Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-white text-5xl md:text-8xl font-black mb-6 tracking-tighter">Meet Our Co-Founders</h2>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed font-light">
              The visionaries behind VaraKit's mission to democratize marketing technology
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {founders.map((founder, idx) => (
              <div key={idx} className="group relative flex flex-col rounded-[2.5rem] bg-[#1a1433]/50 border border-white/5 overflow-hidden transition-all duration-700 hover:border-white/10 shadow-2xl">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover transition-all duration-[3000ms] group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src = idx === 0
                        ? "https://images.unsplash.com/photo-1573496359142-320d778fb82e?w=1200&auto=format&fit=crop&q=80"
                        : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&auto=format&fit=crop&q=80";
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#0a051a] to-transparent opacity-80" />
                </div>
                <div className="p-10 md:p-14 space-y-6">
                  <div>
                    <h3 className="text-white text-3xl md:text-4xl font-bold mb-4 tracking-tight">{founder.name}</h3>
                    <div className={`inline-flex px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border ${founder.badgeColor}`}>
                      {founder.role}
                    </div>
                  </div>
                  <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
                    {founder.bio.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Growing Team Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-white text-5xl md:text-7xl font-bold mb-6 tracking-tight">Our Growing Team</h2>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed font-light">
              Talented professionals dedicated to building the future of marketing
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {coreTeam.map((member, idx) => (
              <div key={idx} className="group relative flex flex-col md:flex-row gap-10 p-10 rounded-[3rem] bg-slate-900/20 border border-white/5 transition-all duration-500 hover:bg-slate-900/40 hover:border-white/10 shadow-2xl items-center md:items-start text-center md:text-left">
                <div className="w-48 h-60 shrink-0 rounded-[2rem] overflow-hidden shadow-2xl transition-transform group-hover:rotate-2">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=800&auto=format&fit=crop&q=60";
                    }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-4">
                    <h4 className="text-white text-3xl font-bold tracking-tight">{member.name}</h4>
                    <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{member.role}</span>
                  </div>
                  <p className="text-slate-400 text-lg leading-relaxed font-light">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Core Values Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-white text-5xl md:text-7xl font-bold mb-6 tracking-tight">Our Core Values</h2>
          <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed font-light mb-20">
            The principles that guide everything we do at VaraKit
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, idx) => (
              <div key={idx} className="group relative p-12 rounded-[3.5rem] bg-slate-900/20 border border-white/5 backdrop-blur-md transition-all hover:bg-slate-900/40">
                <div className={`w-16 h-16 rounded-[1.25rem] ${value.color} flex items-center justify-center mb-10 mx-auto shadow-lg transition-transform group-hover:scale-110`}>
                  <value.icon className={`w-8 h-8 ${value.iconColor}`} />
                </div>
                <h3 className="text-white text-2xl font-bold mb-4 tracking-tight">{value.title}</h3>
                <p className="text-slate-400 text-lg leading-relaxed font-light">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us on This Journey Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative p-12 md:p-24 rounded-[4rem] bg-slate-900/20 border border-white/5 backdrop-blur-3xl text-center overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 top-0 bg-linear-to-br from-cyan-500/5 via-transparent to-purple-500/10 pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-white text-5xl md:text-8xl font-black mb-10 tracking-tighter leading-none">
                <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  Join Us on This Journey
                </span>
              </h2>
              <p className="text-slate-400 text-2xl font-light mb-14 leading-relaxed max-w-3xl mx-auto">
                We're building the future of marketing technology, and we'd love for you to be part of it.
                Start your free trial today and experience the VaraKit difference.
              </p>
              <Link href="/get-started">
                <Button size="lg" className="bg-linear-to-r from-purple-500 to-rose-500 hover:from-purple-600 hover:to-rose-600 text-white font-black h-20 px-16 rounded-[1.5rem] text-2xl shadow-[0_25px_50px_-12px_rgba(236,72,153,0.4)] transition-all transform hover:scale-105 active:scale-95">
                  Get Started Free <ArrowRight className="ml-4 w-7 h-7" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Be the First to Know Section */}
      <section className="relative py-32 px-4 bg-[#0a051a]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative p-10 md:p-20 rounded-[3.5rem] bg-slate-900/20 border border-white/5 backdrop-blur-2xl shadow-[0_50px_100px_-20px_rgba(34,211,238,0.1)]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/5 border border-cyan-500/10 mb-10">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.25em]">Stay Updated</span>
            </div>

            <h2 className="text-white text-5xl md:text-6xl font-bold mb-6 tracking-tight">Be the First to Know</h2>
            <p className="text-slate-400 text-xl font-light mb-14">Get early access to new features and exclusive updates</p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-10 bg-black/40 p-2 rounded-[1.5rem] border border-white/5 shadow-inner">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border-0 focus-visible:ring-0 text-white h-14 text-xl px-8 placeholder:text-slate-700 w-full"
              />
              <Button className="bg-linear-to-r from-cyan-400 to-purple-600 hover:from-cyan-500 hover:to-purple-700 text-white font-black h-14 px-10 rounded-2xl text-lg shadow-xl shrink-0">
                Notify Me
              </Button>
            </div>

            <p className="text-slate-600 text-md font-bold uppercase tracking-widest tracking-tighter">Join 5,000+ users already on the waitlist</p>
          </div>
        </div>
      </section>
    </div>
  );
}
