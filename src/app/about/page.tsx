import { Check, Users, Target, Zap } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function About() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-primary to-secondary text-primary-foreground py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            About Milestone Group Logistics
          </h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Leading the way in professional 3PL logistics for over 15 years,
            serving e-commerce businesses worldwide with trusted warehousing and
            fulfillment solutions.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <img
                src="/assets/logistics-team-meeting.jpg"
                alt="Our team"
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To empower e-commerce businesses with reliable, scalable
                logistics solutions that streamline operations and enhance
                customer satisfaction. We believe that great logistics shouldn't
                be complicated.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <span className="text-muted-foreground">
                    Reliable 24/7 operations and support
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <span className="text-muted-foreground">
                    Advanced technology integration
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <span className="text-muted-foreground">
                    Competitive pricing with transparent billing
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 space-y-6">
              <h2 className="text-4xl font-bold">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be the most trusted logistics partner for e-commerce
                businesses globally, recognized for operational excellence,
                innovation, and customer-centric solutions.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Target className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <span className="text-muted-foreground">
                    Strategic growth across North America
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Zap className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <span className="text-muted-foreground">
                    Continuous innovation in logistics tech
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <span className="text-muted-foreground">
                    Building long-term client partnerships
                  </span>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="/assets/modern-warehouse-interior.jpg"
                alt="Our vision"
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Why Choose Milestone Logistics?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Team",
                description:
                  "Our experienced team has handled millions of shipments with a proven track record of success.",
              },
              {
                title: "Technology Driven",
                description:
                  "Cutting-edge logistics software provides real-time visibility and control over your inventory.",
              },
              {
                title: "Scalable Solutions",
                description:
                  "Grow your business without worrying about logistics. We scale with your needs.",
              },
              {
                title: "Strategic Locations",
                description:
                  "Our 12 warehouses nationwide ensure fast delivery times and reduced shipping costs.",
              },
              {
                title: "Partnerships Ready",
                description:
                  "Seamless integration with Shopify, WooCommerce, and all major e-commerce platforms.",
              },
              {
                title: "24/7 Support",
                description:
                  "Dedicated customer support team available round the clock to assist you.",
              },
            ].map((item, index) => (
              <Card key={index} className="border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Our Leadership Team
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "John Anderson",
                role: "CEO & Founder",
                image: "/assets/professional-man-ceo.jpg",
                initials: "JA",
              },
              {
                name: "Sarah Mitchell",
                role: "Chief Operations Officer",
                image: "/assets/professional-woman-coo.jpg",
                initials: "SM",
              },
              {
                name: "Michael Chen",
                role: "Vice President, Technology",
                image: "/assets/professional-man-tech.jpg",
                initials: "MC",
              },
            ].map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader className="space-y-4 pt-6">
                  <div className="flex justify-center">
                    <Avatar className="w-24 h-24">
                      <AvatarImage
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                      />
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                  </div>
                  <div>
                    <CardTitle>{member.name}</CardTitle>
                    <CardDescription className="text-primary font-semibold">
                      {member.role}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
