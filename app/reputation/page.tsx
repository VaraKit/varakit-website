import { ComingSoonProduct } from "@/components/common/coming-soon-product";

export default function ReputationPage() {
  return (
    <ComingSoonProduct
      id="reputation"
      iconName="star"
      title="Reputation Management"
      gradient="from-pink-500 to-rose-600"
      description="Monitor and manage your online reputation"
      longDescription="Monitor and manage your online reputation with automated review responses, sentiment analysis, and brand monitoring. Respond to reviews in under 1 hour and increase ratings by 0.8 stars."
      expectedLaunch="Q4 2025"
      features={[
        {
          iconName: "eye",
          title: "Review Monitoring",
          description: "Track reviews across Google, Yelp, Facebook, and more"
        },
        {
          iconName: "bot",
          title: "AI Response Generation",
          description: "Automatically generate personalized review responses"
        },
        {
          iconName: "piecechart",
          title: "Sentiment Analysis",
          description: "Understand customer sentiment and identify trends"
        },
        {
          iconName: "search",
          title: "Brand Mention Tracking",
          description: "Monitor what people are saying about your brand online"
        },
        {
          iconName: "alertcircle",
          title: "Crisis Alerts",
          description: "Get notified immediately of negative reviews or mentions"
        },
        {
          iconName: "users",
          title: "Competitor Monitoring",
          description: "Track competitor reviews and ratings"
        },
        {
          iconName: "thumbsup",
          title: "Review Requests",
          description: "Automatically request reviews from happy customers"
        },
        {
          iconName: "messagesquare",
          title: "Response Management",
          description: "Manage all review responses from one dashboard"
        }
      ]}
      useCases={[
        {
          title: "Local Businesses",
          description: "Build trust and attract more customers with excellent online reviews.",
          examples: ["Restaurants", "Hotels", "Salons", "Medical practices"]
        },
        {
          title: "Service Providers",
          description: "Showcase your expertise and win more clients with social proof.",
          examples: ["Contractors", "Lawyers", "Accountants", "Consultants"]
        },
        {
          title: "E-commerce",
          description: "Boost conversions with positive reviews and ratings.",
          examples: ["Online stores", "Marketplaces", "Amazon sellers", "Shopify"]
        },
        {
          title: "Multi-Location Brands",
          description: "Manage reputation across all locations from one platform.",
          examples: ["Franchises", "Chains", "Retail", "Healthcare"]
        }
      ]}
      stats={[
        { value: "< 1hr", label: "Response Time" },
        { value: "+0.8★", label: "Rating Boost" },
        { value: "+73%", label: "Positive Reviews" }
      ]}

    />
  )
}
