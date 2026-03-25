import { ComingSoonProduct } from "@/components/common/coming-soon-product";


export default function SEMPage() {
  return (
    <ComingSoonProduct
      id="sem"
      iconName="barchart"
      title="SEM & Advertising"
      gradient="from-indigo-500 to-purple-600"
      description="AI-optimized ad campaigns"
      longDescription="Optimize your ad campaigns across Google, Facebook, and other platforms with AI-powered bidding and targeting. Achieve 4.2x ROAS and reduce CPC by 32%."
      expectedLaunch="Q3 2025"
      features={[
        {
          iconName: "target",
          title: "Multi-Platform Campaigns",
          description: "Manage Google, Facebook, Instagram, and LinkedIn ads in one place"
        },
        {
          iconName: "bot",
          title: "AI Bid Optimization",
          description: "Automatically adjust bids to maximize ROI"
        },
        {
          iconName: "users",
          title: "Audience Targeting",
          description: "AI identifies and targets your ideal customers"
        },
        {
          iconName: "sparkles",
          title: "A/B Testing",
          description: "Automatically test ad variations and optimize performance"
        },
        {
          iconName: "dollarsign",
          title: "Budget Management",
          description: "Smart allocation across campaigns and platforms"
        },
        {
          iconName: "piecechart",
          title: "ROI Tracking",
          description: "Real-time tracking of ad spend and conversions"
        },
        {
          iconName: "filetext",
          title: "Ad Copy Generator",
          description: "AI creates high-converting ad copy and headlines"
        },
        {
          iconName: "trendingup",
          title: "Performance Insights",
          description: "Actionable insights to improve campaign performance"
        }
      ]}
      useCases={[
        {
          title: "E-commerce",
          description: "Drive sales with product ads and retargeting campaigns.",
          examples: ["Online stores", "Shopify", "Amazon sellers", "Dropshipping"]
        },
        {
          title: "Lead Generation",
          description: "Capture qualified leads at the lowest cost per acquisition.",
          examples: ["B2B services", "Agencies", "SaaS", "Courses"]
        },
        {
          title: "Local Businesses",
          description: "Attract nearby customers with geo-targeted ads.",
          examples: ["Restaurants", "Services", "Retail", "Healthcare"]
        },
        {
          title: "App Marketing",
          description: "Drive app installs and user acquisition efficiently.",
          examples: ["Mobile apps", "Games", "SaaS", "Platforms"]
        }
      ]}
      stats={[
        { value: "4.2x", label: "ROAS" },
        { value: "-32%", label: "CPC" },
        { value: "+28%", label: "Conversions" }
      ]}
    />
  )
}
