'use client';

import { useState, useEffect } from 'react';
import { Cookie, X, Settings, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

type CookiePreferences = {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
};

const COOKIE_CONSENT_KEY = 'varakit-cookie-consent';

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true, // Always required
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Check if user has already made a choice
    const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!savedConsent) {
      // Small delay for better UX
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({
      preferences: prefs,
      timestamp: new Date().toISOString(),
    }));
    setIsVisible(false);
  };

  const handleAcceptAll = () => {
    const allAccepted = { essential: true, analytics: true, marketing: true };
    setPreferences(allAccepted);
    savePreferences(allAccepted);
  };

  const handleRejectAll = () => {
    const essentialOnly = { essential: true, analytics: false, marketing: false };
    setPreferences(essentialOnly);
    savePreferences(essentialOnly);
  };

  const handleSavePreferences = () => {
    savePreferences(preferences);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Backdrop for settings modal */}
      {showSettings && (
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
          onClick={() => setShowSettings(false)}
        />
      )}

      {/* Main banner or Settings modal */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-auto">
        {!showSettings ? (
          /* Cookie Banner */
          <div className="max-w-4xl mx-auto">
            <div className="relative backdrop-blur-xl bg-slate-900/95 border border-slate-700/50 rounded-2xl p-6 shadow-2xl shadow-purple-500/10">
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-t-2xl" />
              
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                {/* Icon and text */}
                <div className="flex gap-4 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
                    <Cookie className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-white font-medium text-lg">We value your privacy</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. 
                      By clicking &quot;Accept All&quot;, you consent to our use of cookies. Read our{' '}
                      <Link href="/privacy" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
                        Privacy Policy
                      </Link>{' '}
                      to learn more.
                    </p>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                  <Button
                    variant="outline"
                    onClick={() => setShowSettings(true)}
                    className="bg-transparent border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white order-3 sm:order-1"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Customize
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleRejectAll}
                    className="bg-transparent border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white order-2"
                  >
                    Reject All
                  </Button>
                  <Button
                    onClick={handleAcceptAll}
                    className="bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 order-1 sm:order-3"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Accept All
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Cookie Settings Modal */
          <div className="max-w-lg mx-auto">
            <div className="relative backdrop-blur-xl bg-slate-900/95 border border-slate-700/50 rounded-2xl shadow-2xl shadow-purple-500/10 overflow-hidden">
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-cyan-500 via-purple-500 to-pink-500" />
              
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-white font-medium text-lg">Cookie Preferences</h3>
                </div>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cookie options */}
              <div className="p-6 space-y-4">
                {/* Essential */}
                <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-white font-medium">Essential Cookies</h4>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                        Required
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm">
                      Necessary for the website to function. Cannot be disabled.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <div className="w-12 h-6 rounded-full bg-cyan-500 flex items-center justify-end px-1">
                      <div className="w-4 h-4 rounded-full bg-white" />
                    </div>
                  </div>
                </div>

                {/* Analytics */}
                <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <div>
                    <h4 className="text-white font-medium mb-1">Analytics Cookies</h4>
                    <p className="text-slate-400 text-sm">
                      Help us understand how visitors interact with our website.
                    </p>
                  </div>
                  <button 
                    onClick={() => setPreferences(p => ({ ...p, analytics: !p.analytics }))}
                    className="shrink-0"
                  >
                    <div className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${
                      preferences.analytics 
                        ? 'bg-cyan-500 justify-end' 
                        : 'bg-slate-600 justify-start'
                    }`}>
                      <div className="w-4 h-4 rounded-full bg-white" />
                    </div>
                  </button>
                </div>

                {/* Marketing */}
                <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <div>
                    <h4 className="text-white font-medium mb-1">Marketing Cookies</h4>
                    <p className="text-slate-400 text-sm">
                      Used to deliver relevant advertisements and track campaigns.
                    </p>
                  </div>
                  <button 
                    onClick={() => setPreferences(p => ({ ...p, marketing: !p.marketing }))}
                    className="shrink-0"
                  >
                    <div className={`w-12 h-6 rounded-full transition-colors flex items-center px-1 ${
                      preferences.marketing 
                        ? 'bg-cyan-500 justify-end' 
                        : 'bg-slate-600 justify-start'
                    }`}>
                      <div className="w-4 h-4 rounded-full bg-white" />
                    </div>
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 p-6 border-t border-slate-700/50 bg-slate-800/30">
                <Button
                  variant="outline"
                  onClick={handleRejectAll}
                  className="flex-1 bg-transparent border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  Reject All
                </Button>
                <Button
                  onClick={handleSavePreferences}
                  className="flex-1 bg-linear-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0"
                >
                  Save Preferences
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
