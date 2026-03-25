"use client";

import { Mail, MapPin, MessageSquare, Send, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaFacebook, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you soon.");
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email Us",
      value: "support@varakit.com",
      href: "mailto:support@varakit.com",
      color: "from-cyan-500 to-blue-600"
    },
    {
      icon: MessageSquare,
      label: "Support",
      value: "Chat with Support",
      href: "#",
      color: "from-purple-500 to-pink-600"
    },
  ];

  return (
    <div className="relative min-h-screen pt-20">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-linear-to-r from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl -z-10 animate-pulse" />

      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300 text-sm">Contact Us</span>
            </div>
            <h1 className="text-white text-4xl md:text-6xl font-bold">
              Let's Talk{" "}
              <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Growth
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Have questions about VaraKit? Our team is here to help you scale your business with AI.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Details */}
            <div className="space-y-6">
              <div className="grid gap-6">
                {contactInfo.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all group flex items-center gap-6"
                  >
                    <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${item.color} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">{item.label}</p>
                      <p className="text-white text-lg font-bold">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-800 rounded-2xl p-8">
                <h3 className="text-white text-xl font-bold mb-6">Follow Us</h3>
                <div className="flex gap-4">
                  {[
                    { icon: FaInstagram, href: "https://www.instagram.com/varakit.ai/", color: "hover:bg-pink-500" },
                    { icon: FaYoutube, href: "https://www.youtube.com/@VaraKit.ai.solutions", color: "hover:bg-sky-500" },
                    { icon: FaLinkedin, href: "https://www.linkedin.com/company/varakit", color: "hover:bg-blue-600" },
                    { icon: FaFacebook, href: "https://www.facebook.com/profile.php?id=61582381734541", color: "hover:bg-slate-700" }
                  ].map((social, idx) => (
                    <a
                      key={idx}
                      href={social.href}
                      className={`w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 transition-all ${social.color} hover:text-white hover:scale-110`}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="backdrop-blur-xl bg-slate-900/60 border border-slate-700 shadow-2xl rounded-3xl p-8 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

              <form onSubmit={handleSubmit} className="space-y-6 relative">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium ml-1">First Name</label>
                    <Input
                      required
                      placeholder="John"
                      className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-cyan-500/50 transition-colors h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-300 text-sm font-medium ml-1">Last Name</label>
                    <Input
                      required
                      placeholder="Doe"
                      className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-cyan-500/50 transition-colors h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-slate-300 text-sm font-medium ml-1">Email Address</label>
                  <Input
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-cyan-500/50 transition-colors h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-slate-300 text-sm font-medium ml-1">Company (Optional)</label>
                  <Input
                    placeholder="ABC Inc."
                    className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-cyan-500/50 transition-colors h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-slate-300 text-sm font-medium ml-1">Message</label>
                  <Textarea
                    required
                    placeholder="How can we help your business?"
                    className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-cyan-500/50 transition-colors min-h-[150px] rounded-xl resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg h-14 text-lg font-bold rounded-xl active:scale-[0.98] transition-transform"
                >
                  {isSubmitting ? "Sending Message..." : (
                    <>
                      Send Message <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
