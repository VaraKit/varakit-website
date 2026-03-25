'use client';

import { FileText, Scale, Shield, CreditCard, AlertTriangle, Ban, Gavel, Mail } from 'lucide-react';

export default function TermsOfUsePage() {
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
            <Scale className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 text-sm">Legal</span>
          </div>
          <h1 className="text-4xl md:text-5xl text-white mb-4">Terms of Use</h1>
          <p className="text-slate-400">Last updated: {lastUpdated}</p>
        </div>

        {/* Content */}
        <div className="backdrop-blur-xl bg-slate-900/60 border border-slate-700/50 rounded-3xl p-8 md:p-12 space-y-10">
          
          {/* Introduction */}
          <div className="prose prose-invert max-w-none">
            <p className="text-slate-300 text-lg leading-relaxed">
              Welcome to VaraKit. These Terms of Use (&quot;Terms&quot;) govern your access to and use of the VaraKit platform, 
              website, and services (collectively, the &quot;Service&quot;) operated by VaraKit LLC (&quot;VaraKit,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;).
            </p>
            <p className="text-slate-300 leading-relaxed">
              By accessing or using our Service, you agree to be bound by these Terms. If you do not agree to these Terms, 
              please do not use our Service.
            </p>
          </div>

          {/* Section 1: Description of Services */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">1. Description of Services</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>
                VaraKit provides an AI-powered platform that enables users to create websites, manage their digital presence, 
                and access various marketing and business tools. Our services include, but are not limited to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li>AI-powered website builder</li>
                <li>Brand management tools</li>
                <li>SEO and marketing optimization</li>
                <li>Customer relationship management (CRM)</li>
                <li>Social media management</li>
                <li>Website hosting and deployment</li>
              </ul>
            </div>
          </div>

          {/* Section 2: User Accounts */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">2. User Accounts</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p><strong className="text-white">2.1 Registration:</strong> To access certain features of our Service, you must create an account. You agree to provide accurate, current, and complete information during registration and to keep your account information updated.</p>
              <p><strong className="text-white">2.2 Account Security:</strong> You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.</p>
              <p><strong className="text-white">2.3 Age Requirement:</strong> You must be at least 18 years old to create an account and use our Service. By using VaraKit, you represent and warrant that you meet this age requirement.</p>
              <p><strong className="text-white">2.4 One Account Per User:</strong> Each user may maintain only one account. Creating multiple accounts may result in termination of all associated accounts.</p>
            </div>
          </div>

          {/* Section 3: Payment & Billing */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">3. Payment & Billing</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p><strong className="text-white">3.1 Subscription Plans:</strong> VaraKit offers various subscription plans with different features and pricing. By selecting a paid plan, you agree to pay the applicable fees as described at the time of purchase.</p>
              <p><strong className="text-white">3.2 Billing Cycle:</strong> Subscription fees are billed in advance on a monthly or annual basis, depending on your selected plan. Your subscription will automatically renew at the end of each billing period unless you cancel before the renewal date.</p>
              <p><strong className="text-white">3.3 Payment Processing:</strong> All payments are processed securely through Stripe. By providing payment information, you authorize us to charge your selected payment method for all fees incurred.</p>
              <p><strong className="text-white">3.4 Price Changes:</strong> We reserve the right to modify our pricing at any time. Price changes will be communicated at least 30 days in advance and will apply to subsequent billing cycles.</p>
              <p><strong className="text-white">3.5 Credits:</strong> Some features may require credits, which can be purchased separately or included in your subscription plan. Unused credits may expire according to the terms specified at the time of purchase.</p>
            </div>
          </div>

          {/* Section 4: Refund Policy */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">4. Refund Policy</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p><strong className="text-white">4.1 Subscription Refunds:</strong> If you are not satisfied with our Service, you may request a refund within 14 days of your initial subscription purchase. Refund requests after this period will be evaluated on a case-by-case basis.</p>
              <p><strong className="text-white">4.2 Credit Purchases:</strong> Credit purchases are non-refundable once credits have been used. Unused credits from a credit pack purchase may be refunded within 14 days of purchase.</p>
              <p><strong className="text-white">4.3 Renewal Refunds:</strong> Automatic renewal charges are generally non-refundable. However, if you forgot to cancel and have not used the Service during the new billing period, you may request a refund within 7 days of the renewal charge.</p>
              <p><strong className="text-white">4.4 Pro-rated Refunds:</strong> We do not offer pro-rated refunds for partial months or years of service when you cancel your subscription.</p>
              <p><strong className="text-white">4.5 How to Request a Refund:</strong> To request a refund, please contact us at support@varakit.com with your account details and reason for the refund request. We will respond within 5 business days.</p>
            </div>
          </div>

          {/* Section 5: Intellectual Property */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">5. Intellectual Property</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p><strong className="text-white">5.1 VaraKit&apos;s IP:</strong> The Service, including its original content, features, and functionality, is owned by VaraKit LLC and is protected by copyright, trademark, and other intellectual property laws.</p>
              <p><strong className="text-white">5.2 Your Content:</strong> You retain ownership of any content, data, or materials you upload to the Service (&quot;User Content&quot;). By uploading User Content, you grant VaraKit a non-exclusive, worldwide, royalty-free license to use, store, and process your content solely for the purpose of providing the Service.</p>
              <p><strong className="text-white">5.3 AI-Generated Content:</strong> Content generated by our AI tools based on your prompts belongs to you. You may use AI-generated content for personal or commercial purposes. However, you are responsible for ensuring that your use of AI-generated content complies with applicable laws and does not infringe on third-party rights.</p>
              <p><strong className="text-white">5.4 Feedback:</strong> Any feedback, suggestions, or ideas you provide about the Service may be used by VaraKit without any obligation to you.</p>
            </div>
          </div>

          {/* Section 6: User Content & AI Data */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">6. User Content & AI Data</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p><strong className="text-white">6.1 Prompt Storage:</strong> We store the prompts you submit to our AI tools and the corresponding outputs generated. This data is used to provide the Service, improve our AI models, and troubleshoot issues.</p>
              <p><strong className="text-white">6.2 Data Usage:</strong> Your prompts and AI-generated outputs may be used in anonymized and aggregated form to improve our Service. We will not share your identifiable prompt data with third parties without your consent.</p>
              <p><strong className="text-white">6.3 Content Responsibility:</strong> You are solely responsible for the prompts you submit and the content you create using our Service. You agree not to use the Service to generate content that is illegal, harmful, or violates third-party rights.</p>
            </div>
          </div>

          {/* Section 7: Acceptable Use */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-red-500 to-rose-600 flex items-center justify-center">
                <Ban className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">7. Acceptable Use</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>You agree not to use the Service to:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on the intellectual property rights of others</li>
                <li>Create or distribute harmful, abusive, or offensive content</li>
                <li>Engage in fraudulent activities or misrepresent your identity</li>
                <li>Attempt to gain unauthorized access to our systems or other users&apos; accounts</li>
                <li>Interfere with or disrupt the Service or servers</li>
                <li>Use automated tools to access the Service without our permission</li>
                <li>Resell or redistribute the Service without authorization</li>
                <li>Create websites that promote illegal activities, hate speech, or violence</li>
              </ul>
            </div>
          </div>

          {/* Section 8: Account Termination */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-slate-500 to-slate-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">8. Account Termination</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p><strong className="text-white">8.1 Termination by You:</strong> You may cancel your account at any time through your account settings or by contacting us at support@varakit.com. Cancellation will take effect at the end of your current billing period.</p>
              <p><strong className="text-white">8.2 Termination by VaraKit:</strong> We reserve the right to suspend or terminate your account at any time, with or without notice, for any reason, including but not limited to:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-400 ml-4">
                <li>Violation of these Terms</li>
                <li>Fraudulent or illegal activity</li>
                <li>Non-payment of fees</li>
                <li>Extended period of inactivity (12+ months)</li>
                <li>Requests by law enforcement or government agencies</li>
              </ul>
              <p><strong className="text-white">8.3 Effect of Termination:</strong> Upon termination, your right to use the Service will immediately cease. We may delete your account data, including websites you have created, within 30 days of termination. We recommend exporting any important data before canceling your account.</p>
              <p><strong className="text-white">8.4 Survival:</strong> Sections regarding intellectual property, limitation of liability, indemnification, and governing law will survive termination of these Terms.</p>
            </div>
          </div>

          {/* Section 9: Disclaimers */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-yellow-500 to-amber-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">9. Disclaimers</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p><strong className="text-white">9.1 &quot;As Is&quot; Service:</strong> THE SERVICE IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>
              <p><strong className="text-white">9.2 No Guarantee:</strong> We do not guarantee that the Service will be uninterrupted, secure, or error-free. AI-generated content may contain inaccuracies, and you should review all content before use.</p>
              <p><strong className="text-white">9.3 Third-Party Services:</strong> The Service may integrate with or contain links to third-party services. We are not responsible for the content, privacy practices, or availability of third-party services.</p>
            </div>
          </div>

          {/* Section 10: Limitation of Liability */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center">
                <Scale className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">10. Limitation of Liability</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, VARAKIT LLC AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, OR BUSINESS OPPORTUNITIES, ARISING OUT OF OR RELATED TO YOUR USE OF THE SERVICE.</p>
              <p>OUR TOTAL LIABILITY FOR ANY CLAIMS ARISING FROM OR RELATED TO THESE TERMS OR THE SERVICE SHALL NOT EXCEED THE AMOUNT YOU PAID TO VARAKIT IN THE 12 MONTHS PRECEDING THE CLAIM.</p>
            </div>
          </div>

          {/* Section 11: Governing Law */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Gavel className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">11. Governing Law</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>These Terms shall be governed by and construed in accordance with the laws of the State of Hawaii, United States, without regard to its conflict of law provisions. Any disputes arising from these Terms or the Service shall be resolved in the state or federal courts located in Hawaii.</p>
            </div>
          </div>

          {/* Section 12: Changes to Terms */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-pink-500 to-rose-600 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">12. Changes to Terms</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>We reserve the right to modify these Terms at any time. If we make material changes, we will notify you by email or by posting a notice on our website at least 30 days before the changes take effect. Your continued use of the Service after the effective date constitutes your acceptance of the modified Terms.</p>
            </div>
          </div>

          {/* Section 13: Contact Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl text-white">13. Contact Information</h2>
            </div>
            <div className="text-slate-300 space-y-3 pl-13">
              <p>If you have any questions about these Terms, please contact us at:</p>
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                <p className="text-white font-medium">VaraKit LLC</p>
                <p>Email: <a href="mailto:support@varakit.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">support@varakit.com</a></p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
