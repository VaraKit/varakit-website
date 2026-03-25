import { ComingSoonProduct } from "@/components/common/coming-soon-product";

export default function CRMPage() {
  return (
    <ComingSoonProduct
      id="crm"
      iconName="users"
      title="CRM & Lead Management"
      gradient="from-orange-500 to-red-600"
      description="Manage customers and automate follow-ups"
      longDescription="Manage customer relationships and nurture leads with intelligent automation, pipeline tracking, and email sequences. Increase conversion rates by 38% and close 52% more deals."
      expectedLaunch="Q3 2025"
      features={[
        {
          iconName: "users",
          title: "Contact Management",
          description: "Centralize all customer data and interactions in one place"
        },
        {
          iconName: "target",
          title: "Lead Scoring",
          description: "AI prioritizes leads based on conversion probability"
        },
        {
          iconName: "piecechart",
          title: "Pipeline Tracking",
          description: "Visualize and manage your sales pipeline effectively"
        },
        {
          iconName: "mail",
          title: "Email Automation",
          description: "Set up automated email sequences and follow-ups"
        },
        {
          iconName: "checksquare",
          title: "Task Management",
          description: "Never miss a follow-up with automated task creation"
        },
        {
          iconName: "piecechart",
          title: "Sales Analytics",
          description: "Track performance metrics and forecast revenue"
        },
        {
          iconName: "bot",
          title: "AI Insights",
          description: "Get intelligent recommendations to close deals faster"
        },
        {
          iconName: "userplus",
          title: "Lead Capture",
          description: "Capture leads from websites, forms, and social media"
        }
      ]}
      useCases={[
        {
          title: "Sales Teams",
          description: "Streamline sales processes and close deals faster with automation.",
          examples: ["B2B sales", "Consultants", "Agencies", "Services"]
        },
        {
          title: "Real Estate",
          description: "Manage properties, clients, and deals all in one platform.",
          examples: ["Agents", "Brokers", "Property managers", "Developers"]
        },
        {
          title: "Professional Services",
          description: "Track client relationships and automate client onboarding.",
          examples: ["Law firms", "Accountants", "Consultants", "Coaches"]
        },
        {
          title: "E-commerce",
          description: "Recover abandoned carts and nurture customers with targeted campaigns.",
          examples: ["Online stores", "Subscription boxes", "Digital products", "Courses"]
        }
      ]}
      stats={[
        { value: "+38%", label: "Conversions" },
        { value: "< 2min", label: "Response Time" },
        { value: "+52%", label: "Deals Closed" }
      ]}
    />
  );

}
