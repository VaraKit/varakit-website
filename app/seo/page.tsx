import { ComingSoonProduct } from "@/components/common/coming-soon-product";

export default function SEOPage() {
  return (
    <ComingSoonProduct
      id="seo"
      iconName="trendingup"
      title="SEO Automation"
      gradient="from-purple-500 to-pink-600"
      description="Boost your search rankings with automated SEO"
      longDescription="Boost your search rankings with automated SEO optimization, keyword research, and content recommendations. Increase organic traffic by 67% and climb 12+ positions on average."
      expectedLaunch="Q2 2025"
      features={[
        {
          iconName: "search",
          title: "Keyword Research",
          description: "Discover high-value keywords with AI-powered research tools"
        },
        {
          iconName: "filetext",
          title: "On-Page Optimization",
          description: "Automated suggestions for meta tags, headings, and content"
        },
        {
          iconName: "link",
          title: "Backlink Monitoring",
          description: "Track and analyze your backlink profile automatically"
        },
        {
          iconName: "trendingup",
          title: "SERP Tracking",
          description: "Monitor your search engine rankings in real-time"
        },
        {
          iconName: "eye",
          title: "Competitor Analysis",
          description: "Spy on competitors and discover their SEO strategies"
        },
        {
          iconName: "checksquare",
          title: "Technical SEO Audits",
          description: "Identify and fix technical issues affecting your rankings"
        },
        {
          iconName: "filetext",
          title: "Content Optimization",
          description: "AI-powered suggestions to improve existing content"
        },
        {
          iconName: "piecechart",
          title: "Performance Reporting",
          description: "Comprehensive reports on traffic, rankings, and ROI"
        }
      ]}
      useCases={[
        {
          title: "E-commerce",
          description: "Drive organic traffic to product pages and increase sales without paid ads.",
          examples: ["Online stores", "Marketplaces", "Dropshipping", "Amazon sellers"]
        },
        {
          title: "Local Businesses",
          description: "Dominate local search results and attract nearby customers.",
          examples: ["Restaurants", "Salons", "Lawyers", "Medical practices"]
        },
        {
          title: "Content Sites",
          description: "Rank for competitive keywords and grow organic traffic exponentially.",
          examples: ["Blogs", "News sites", "Magazines", "Publishers"]
        },
        {
          title: "SaaS Companies",
          description: "Increase organic signups and reduce customer acquisition costs.",
          examples: ["Software", "Apps", "Platforms", "Tools"]
        }
      ]}
      stats={[
        { value: "+12", label: "Positions" },
        { value: "+67%", label: "Traffic" },
        { value: "1000+", label: "Keywords" }
      ]}

    />
  )
}
