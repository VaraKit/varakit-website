"use client";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";


export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Check initial userId from localStorage
        const storedUserId = localStorage.getItem('userId');
        setUserId(storedUserId);
        setIsLoaded(true);

        // Listen for storage changes (userId update after sign-in)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'userId') {
                console.log('📝 Header: userId changed in localStorage', e.newValue);
                setUserId(e.newValue);
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const scrollToProducts = () => {
        setProductsDropdownOpen(false);

        if (pathname === "/") {
            // Already on homepage, just scroll
            const element = document.getElementById("products");
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        } else {
            // Navigate to homepage first, then scroll after a short delay
            router.push("/");
            setTimeout(() => {
                const element = document.getElementById("products");
                if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                }
            }, 100);
        }
    };

    // Build sign-in URL with redirect parameter
    const getSignInUrl = () => {
        if (userId) return '/tools';
        const redirectParam = encodeURIComponent(pathname);
        return `/auth/sign-in?redirect=${redirectParam}`;
    };

    const products = [
        { id: "ai-web-builder", name: "AI Website Builder", status: "live" },
        { id: "social-media", name: "Social Media Management", status: "coming-soon" },
        { id: "seo", name: "SEO Automation", status: "coming-soon" },
        { id: "crm", name: "CRM & Lead Management", status: "coming-soon" },
        { id: "sem", name: "SEM & Advertising", status: "coming-soon" },
        { id: "reputation", name: "Reputation Management", status: "coming-soon" }
    ];

    return (
        <header className="border-b border-white/10 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50 shadow-lg shadow-purple-900/10">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                <Link href="/"
                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                    <img src="/images/logo.png" alt="VaraKit" className="h-8" />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-1">
                    {/* Products Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setProductsDropdownOpen(true)}
                        onMouseLeave={() => setProductsDropdownOpen(false)}
                    >
                        <button

                            className="relative px-4 py-2 text-slate-300 hover:text-white transition-colors group flex items-center gap-1"
                        >
                            Products
                            <ChevronDown className={`w-4 h-4 transition-transform ${productsDropdownOpen ? 'rotate-180' : ''}`} />
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-cyan-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                        </button>

                        {/* Dropdown Menu */}
                        {productsDropdownOpen && (
                            <div className="absolute top-full left-0 pt-2 w-72">
                                <div className="backdrop-blur-2xl bg-slate-900/95 border border-slate-700 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden">
                                    <div className="p-2">
                                        <button
                                            onClick={scrollToProducts}
                                            className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-800/80 transition-colors border-b border-slate-700/50 mb-1"
                                        >
                                            <div className="text-white mb-0.5">All Products</div>
                                            <div className="text-xs text-slate-400">View complete product suite</div>
                                        </button>

                                        {products.map((product) => (
                                            <Link href={`/${product.id}`} key={product.id}>
                                                <button

                                                    onClick={() => {

                                                        setProductsDropdownOpen(false);
                                                    }}
                                                    className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-800/80 transition-colors group"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-slate-300 group-hover:text-white transition-colors text-sm">
                                                            {product.name}
                                                        </span>
                                                        {product.status === "live" ? (
                                                            <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-xs border border-emerald-500/30">
                                                                Live
                                                            </span>
                                                        ) : (
                                                            <span className="px-2 py-0.5 bg-slate-800 text-slate-500 rounded text-xs border border-slate-700">
                                                                Soon
                                                            </span>
                                                        )}
                                                    </div>
                                                </button>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>


                    <Link href="/about">
                        <button className="relative px-4 py-2 text-slate-300 hover:text-white transition-colors group">
                            About
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-cyan-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                        </button>
                    </Link>

                    <Link href="/contact">
                        <button className="relative px-4 py-2 text-slate-300 hover:text-white transition-colors group">
                            Contact
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-cyan-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                        </button>
                    </Link>

                    <Link href="/pricing">
                        <button className="relative px-4 py-2 text-slate-300 hover:text-white transition-colors group">
                            Pricing
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-cyan-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                        </button>
                    </Link>
                </nav>

                {/* Desktop Buttons */}
                {isLoaded && (
                    <div className="hidden md:flex items-center gap-3">
                        <Link href={getSignInUrl()}>
                            <Button
                                variant="ghost"
                                className="text-slate-300 hover:text-white hover:bg-white/10"
                            >
                                {userId ? 'Dashboard' : 'Sign In'}
                            </Button>
                        </Link>
                        <Link href={'/get-started'} >
                            <Button className="bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 shadow-lg shadow-purple-500/30">Get Started</Button>

                        </Link>
                    </div>
                )}

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-slate-300 hover:text-white p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-white/10 bg-slate-900/95 backdrop-blur-xl">
                    <nav className="flex flex-col px-4 py-4 space-y-3">
                        <button
                            onClick={() => {
                                setMobileMenuOpen(false);
                                scrollToProducts();
                            }}
                            className="text-slate-300 hover:text-white transition-colors py-2 text-left"
                        >
                            Products
                        </button>

                        {/* Product Links */}
                        <div className="pl-4 space-y-2 border-l border-slate-700">
                            {products.map((product) => (
                                <Link
                                    key={product.id}
                                    href={`/${product.id}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center justify-between text-slate-400 hover:text-white transition-colors py-1 text-sm"
                                >
                                    <span>{product.name}</span>
                                    {product.status === "live" ? (
                                        <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-xs border border-emerald-500/30">
                                            Live
                                        </span>
                                    ) : (
                                        <span className="px-2 py-0.5 bg-slate-800 text-slate-500 rounded text-xs border border-slate-700">
                                            Soon
                                        </span>
                                    )}
                                </Link>
                            ))}
                        </div>

                        <Link
                            href="/about"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-slate-300 hover:text-white transition-colors py-2"
                        >
                            About
                        </Link>

                        <Link
                            href="/contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-slate-300 hover:text-white transition-colors py-2"
                        >
                            Contact
                        </Link>

                        <Link
                            href="/pricing"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-slate-300 hover:text-white transition-colors py-2"
                        >
                            Pricing
                        </Link>

                        <div className="pt-3 border-t border-white/10 space-y-2">
                            <Link
                                href={getSignInUrl()}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block"
                            >
                                <Button
                                    variant="ghost"
                                    className="w-full text-slate-300 hover:text-white hover:bg-white/10"
                                >
                                    {userId ? 'Dashboard' : 'Sign In'}
                                </Button>
                            </Link>
                            <Link
                                href="/get-started"
                                onClick={() => setMobileMenuOpen(false)}
                                className="block"
                            >
                                <Button className="w-full bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 shadow-lg shadow-purple-500/30">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}