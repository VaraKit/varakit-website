import { ComingSoonProduct } from "@/components/common/coming-soon-product";

export default function SocialMediaPage() {
  return (
    <ComingSoonProduct
      id="social-media"
      iconName="share2"
      title="Social Media Management"
      gradient="from-cyan-500 to-blue-600"
      description="Automate your social media presence across all platforms"
      longDescription="Automate your social media presence across all platforms with AI-generated content, smart scheduling, and analytics. Save 15+ hours per week and boost engagement by 45%."
      expectedLaunch="Q2 2025"
      features={[
        {
          iconName: "calendar",
          title: "Smart Scheduling",
          description: "AI determines the best times to post for maximum engagement"
        },
        {
          iconName: "bot",
          title: "AI Content Generation",
          description: "Create engaging posts, captions, and hashtags automatically"
        },
        {
          iconName: "sparkles",
          title: "Multi-Platform Posting",
          description: "Post to Instagram, Facebook, Twitter, LinkedIn, and more"
        },
        {
          iconName: "piecechart",
          title: "Analytics Dashboard",
          description: "Track engagement, reach, and growth across all platforms"
        },
        {
          iconName: "calendar",
          title: "Content Calendar",
          description: "Plan and visualize your content strategy weeks in advance"
        },
        {
          iconName: "hash",
          title: "Hashtag Optimizer",
          description: "Discover and use the most effective hashtags for your niche"
        },
        {
          iconName: "messagesquare",
          title: "Engagement Tracking",
          description: "Monitor comments, messages, and interactions in one place"
        },
        {
          iconName: "target",
          title: "Audience Insights",
          description: "Understand your audience demographics and behavior"
        }
      ]}
      useCases={[
        {
          title: "Content Creators",
          description: "Maintain consistent posting schedules and grow your audience effortlessly.",
          examples: ["Influencers", "YouTubers", "Bloggers", "Podcasters"]
        },
        {
          title: "Small Businesses",
          description: "Build brand awareness and engage with customers without hiring a social media manager.",
          examples: ["Retail stores", "Restaurants", "Services", "E-commerce"]
        },
        {
          title: "Agencies",
          description: "Manage multiple client accounts efficiently with bulk scheduling and reporting.",
          examples: ["Marketing agencies", "PR firms", "Consultants", "Freelancers"]
        },
        {
          title: "Enterprises",
          description: "Coordinate social strategies across teams and maintain brand consistency.",
          examples: ["Brands", "Corporations", "Franchises", "Multi-location"]
        }
      ]}
      stats={[
        { value: "8+", label: "Platforms" },
        { value: "15hrs", label: "Saved/Week" },
        { value: "+45%", label: "Engagement" }
      ]}

    />
  )
}
