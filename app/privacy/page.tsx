'use client';

import { Shield, Eye, Database, Share2, Clock, UserCheck, Lock, Globe, Mail, Cookie } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 12, 2026";

  return (
    <section className="relative min-h-screen py-20">
      {/* Background effects */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-purple-950 to-slate-950" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-linear-to-r from-purple-500 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

      <div className="relative max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 backdrop-blur-sm mb-6">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 text-sm">Your Privacy Matters</span>
          </div>
          <h1 className="text-4xl md:text-5xl text-white mb-4">Privacy Policy</h1>
          <p className="text-slate-400">Last updated: {lastUpdated}</p>
        </div>

        {/* Content */}
        <div className="backdrop-blur-xl bg-slate-900/60 border border-slate-700/50 rounded-3xl p-8 md:p-12 space-y-10">
          
          {/* Introduction */}
          <div className="prose prose-invert max-w-none">
            <p className="text-slate-300 text-lg leading-relaxed">
              VaraKit LLC (&quot;VaraKit,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy 
              explains how we collect, use, disclose, and safeguard your information when you use our website, platform, 
              and services (collectively, the &quot;Service&quot;).
            </p>
            <p className="text-slate-300 leading-relaxed">
              By using our Service, you consent to the data practices described in this policy. If you do not agree with 
              our practices, please do not use our Service.
            </p>
          </div>

          {/* Section 1: Information We Collect */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">1. Information We Collect</h2>
            </div>
            <div className="text-slate-300 space-y-4 pl-13">
              <p><strong className="text-white">1.1 Information You Provide:</strong></p>
              <ul className="list-disc list-inside space-y-2 text-slate-400 ml-4">
                <li><strong className="text-slate-300">Account Information:</strong> Name, email address, and password when you create an account</li>
                <li><strong className="text-slate-300">Payment Information:</strong> Credit card details, billing address, and transaction history (processed securely through Stripe)</li>
                <li><strong className="text-slate-300">Profile Information:</strong> Business name, website URL, and preferences you provide</li>
                <li><strong className="text-slate-300">Communications:</strong> Messages you send to us via email or support channels</li>
              </ul>

              <p><strong className="text-white">1.2 Information Generated Through Use:</strong></p>
              <ul className="list-disc list-inside space-y-2 text-slate-400 ml-4">
                <li><strong className="text-slate-300">AI Prompts & Outputs:</strong> The prompts you submit to our AI tools and the content generated in response</li>
                <li><strong className="text-slate-300">Website Content:</strong> The websites, pages, and content you create using our platform</li>
                <li><strong className="text-slate-300">Usage Data:</strong> Features used, actions taken, time spent, and interaction patterns</li>
              </ul>

              <p><strong className="text-white">1.3 Automatically Collected Information:</strong></p>
              <ul className="list-disc list-inside space-y-2 text-slate-400 ml-4">
                <li><strong className="text-slate-300">Device Information:</strong> Browser type, operating system, device type, and unique device identifiers</li>
                <li><strong className="text-slate-300">Log Data:</strong> IP address, access times, pages viewed, and referring URLs</li>
                <li><strong className="text-slate-300">Cookies & Tracking:</strong> Cookies, pixels, and similar technologies (see Section 7)</li>
              </ul>
            </div>
          </div>

          {/* Section 2: How We Use Your Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">2. How We Use Your Information</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li><strong className="text-slate-300">Provide the Service:</strong> Create and manage your account, process transactions, and deliver features</li>
                <li><strong className="text-slate-300">Improve Our AI:</strong> Analyze prompts and outputs to enhance our AI models and service quality</li>
                <li><strong className="text-slate-300">Personalize Experience:</strong> Customize features and recommendations based on your usage</li>
                <li><strong className="text-slate-300">Communicate:</strong> Send service updates, security alerts, and promotional messages (with your consent)</li>
                <li><strong className="text-slate-300">Ensure Security:</strong> Detect fraud, prevent abuse, and maintain platform integrity</li>
                <li><strong className="text-slate-300">Legal Compliance:</strong> Comply with applicable laws and respond to legal requests</li>
                <li><strong className="text-slate-300">Analytics:</strong> Understand usage patterns and improve our Service</li>
              </ul>
            </div>
          </div>

          {/* Section 3: How We Share Your Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <Share2 className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">3. How We Share Your Information</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>We do not sell your personal information. We may share your information in the following circumstances:</p>
              
              <p><strong className="text-white">3.1 Service Providers:</strong> We share data with trusted third parties who help us operate our Service:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-400 ml-4">
                <li><strong className="text-slate-300">Stripe:</strong> Payment processing</li>
                <li><strong className="text-slate-300">Supabase:</strong> Database and authentication</li>
                <li><strong className="text-slate-300">Vercel:</strong> Website hosting and deployment</li>
                <li><strong className="text-slate-300">OpenAI:</strong> AI content generation</li>
                <li><strong className="text-slate-300">Analytics providers:</strong> Usage analytics and performance monitoring</li>
              </ul>

              <p><strong className="text-white">3.2 Legal Requirements:</strong> We may disclose information if required by law, court order, or government request.</p>
              
              <p><strong className="text-white">3.3 Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity.</p>
              
              <p><strong className="text-white">3.4 With Your Consent:</strong> We may share information for other purposes with your explicit consent.</p>
            </div>
          </div>

          {/* Section 4: Data Retention */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">4. Data Retention</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>We retain your information for as long as necessary to provide the Service and fulfill the purposes described in this policy:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li><strong className="text-slate-300">Account Data:</strong> Retained while your account is active and for up to 30 days after deletion</li>
                <li><strong className="text-slate-300">Payment Records:</strong> Retained for 7 years for tax and legal compliance</li>
                <li><strong className="text-slate-300">AI Prompts & Outputs:</strong> Retained to provide service history and improve our AI models. You may request deletion of specific data.</li>
                <li><strong className="text-slate-300">Usage Logs:</strong> Retained for up to 12 months for analytics and security purposes</li>
                <li><strong className="text-slate-300">Websites You Create:</strong> Retained while your account is active; deleted within 30 days of account termination</li>
              </ul>
            </div>
          </div>

          {/* Section 5: Your Rights & Choices */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">5. Your Rights & Choices</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>Depending on your location, you may have the following rights:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li><strong className="text-slate-300">Access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong className="text-slate-300">Correction:</strong> Request correction of inaccurate or incomplete data</li>
                <li><strong className="text-slate-300">Deletion:</strong> Request deletion of your personal data (subject to legal retention requirements)</li>
                <li><strong className="text-slate-300">Portability:</strong> Request your data in a portable format</li>
                <li><strong className="text-slate-300">Opt-Out:</strong> Unsubscribe from marketing emails at any time</li>
                <li><strong className="text-slate-300">Cookie Preferences:</strong> Manage cookie settings through our cookie banner or your browser</li>
              </ul>
              <p className="mt-4">To exercise these rights, please contact us at <a href="mailto:support@varakit.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">support@varakit.com</a>. We will respond within 30 days.</p>
            </div>
          </div>

          {/* Section 6: Data Security */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">6. Data Security</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>We implement industry-standard security measures to protect your information:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li>Encryption of data in transit (TLS/SSL) and at rest</li>
                <li>Secure payment processing through PCI-compliant Stripe</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Access controls and authentication requirements</li>
                <li>Secure cloud infrastructure through Vercel and Supabase</li>
              </ul>
              <p className="mt-4">While we strive to protect your data, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.</p>
            </div>
          </div>

          {/* Section 7: Cookies & Tracking */}
          <div id="cookies" className="space-y-4 scroll-mt-24">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-pink-500 to-rose-600 flex items-center justify-center">
                <Cookie className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">7. Cookies & Tracking Technologies</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>We use cookies and similar technologies to enhance your experience:</p>
              
              <p><strong className="text-white">7.1 Essential Cookies:</strong> Required for the Service to function (authentication, security, preferences). These cannot be disabled.</p>
              
              <p><strong className="text-white">7.2 Analytics Cookies:</strong> Help us understand how visitors use our Service. We use this data to improve performance and user experience.</p>
              
              <p><strong className="text-white">7.3 Marketing Cookies:</strong> Used to deliver relevant advertisements and track campaign effectiveness. These are optional.</p>
              
              <p><strong className="text-white">7.4 Managing Cookies:</strong> You can manage your cookie preferences through our cookie consent banner. You can also configure your browser to reject cookies, though this may affect functionality.</p>
            </div>
          </div>

          {/* Section 8: International Data Transfers */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">8. International Data Transfers</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>VaraKit is based in the United States. If you access our Service from outside the US, your information may be transferred to, stored, and processed in the United States or other countries where our service providers operate.</p>
              <p>By using our Service, you consent to the transfer of your information to countries that may have different data protection laws than your country of residence.</p>
            </div>
          </div>

          {/* Section 9: Children's Privacy */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">9. Children&apos;s Privacy</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>Our Service is not intended for children under 18 years of age. We do not knowingly collect personal information from children. If we discover that we have collected information from a child under 18, we will delete it promptly. If you believe we have collected information from a child, please contact us at <a href="mailto:support@varakit.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">support@varakit.com</a>.</p>
            </div>
          </div>

          {/* Section 10: California Privacy Rights */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-yellow-500 to-amber-600 flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">10. California Privacy Rights (CCPA)</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA):</p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li><strong className="text-slate-300">Right to Know:</strong> Request information about the categories and specific pieces of personal data we collect</li>
                <li><strong className="text-slate-300">Right to Delete:</strong> Request deletion of your personal data</li>
                <li><strong className="text-slate-300">Right to Opt-Out:</strong> Opt out of the sale of personal information (we do not sell your data)</li>
                <li><strong className="text-slate-300">Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your privacy rights</li>
              </ul>
              <p className="mt-4">To exercise your CCPA rights, contact us at <a href="mailto:support@varakit.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">support@varakit.com</a>.</p>
            </div>
          </div>

          {/* Section 11: Changes to This Policy */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-slate-500 to-slate-600 flex items-center justify-center">
                <Eye className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">11. Changes to This Policy</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>We may update this Privacy Policy from time to time. If we make material changes, we will notify you by email or by posting a prominent notice on our website at least 30 days before the changes take effect. Your continued use of the Service after the effective date constitutes your acceptance of the updated policy.</p>
            </div>
          </div>

          {/* Section 12: Contact Us */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">12. Contact Us</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                <p className="text-white font-medium">VaraKit LLC</p>
                <p>Email: <a href="mailto:support@varakit.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">support@varakit.com</a></p>
                <p className="text-slate-400 mt-2">For privacy-related inquiries, please include &quot;Privacy&quot; in your email subject line.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
