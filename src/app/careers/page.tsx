"use client";

import { MapPin, Briefcase, DollarSign, Heart, Users, Zap } from "lucide-react";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Careers() {
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  const jobOpenings = [
    {
      id: 1,
      title: "Senior Warehouse Manager",
      department: "Operations",
      location: "Commerce City, CA",
      type: "Full-time",
      salary: "$70,000 - $90,000",
      description:
        "We're seeking an experienced warehouse manager to lead our Commerce City facility. You'll oversee daily operations, manage a team of 50+, and optimize warehouse processes.",
      requirements: [
        "8+ years of warehouse management experience",
        "Knowledge of WMS systems and logistics software",
        "Strong leadership and communication skills",
        "Ability to analyze and optimize operations",
        "Bachelor's degree in Supply Chain or related field",
      ],
    },
    {
      id: 2,
      title: "Software Engineer - Logistics Platform",
      department: "Technology",
      location: "Remote",
      type: "Full-time",
      salary: "$100,000 - $140,000",
      description:
        "Join our tech team to build the next generation of logistics software. You'll work on our fleet management and inventory tracking platform used by 500+ companies.",
      requirements: [
        "5+ years of full-stack development experience",
        "Proficiency in React, Node.js, or similar technologies",
        "Experience with cloud platforms (AWS/GCP)",
        "Strong problem-solving and communication skills",
        "Experience with real-time data systems",
      ],
    },
    {
      id: 3,
      title: "Customer Success Manager",
      department: "Sales & Support",
      location: "Newark, NJ",
      type: "Full-time",
      salary: "$55,000 - $75,000",
      description:
        "Build lasting relationships with our clients and ensure their success. You'll be the main point of contact for 15-20 key accounts, driving satisfaction and retention.",
      requirements: [
        "3+ years of customer success or account management experience",
        "Strong communication and problem-solving abilities",
        "Experience with logistics or supply chain industry",
        "Proficiency in CRM systems",
        "Proven track record of improving customer retention",
      ],
    },
    {
      id: 4,
      title: "Inventory Analyst",
      department: "Operations",
      location: "Chicago, IL",
      type: "Full-time",
      salary: "$45,000 - $60,000",
      description:
        "Monitor and optimize inventory levels across our warehouse network. Analyze trends, forecast demands, and implement strategies to reduce costs and improve efficiency.",
      requirements: [
        "2+ years of inventory management experience",
        "Proficiency in Excel and data analysis",
        "Knowledge of inventory management systems",
        "Strong analytical and problem-solving skills",
        "Bachelor's degree in Supply Chain, Business, or related field",
      ],
    },
    {
      id: 5,
      title: "Logistics Coordinator",
      department: "Operations",
      location: "Commerce City, CA",
      type: "Full-time",
      salary: "$40,000 - $52,000",
      description:
        "Support our operations team by coordinating shipments, managing documentation, and ensuring smooth logistics processes. Entry-level position with strong growth opportunities.",
      requirements: [
        "High school diploma or equivalent",
        "Strong organizational and attention to detail",
        "Computer proficiency and willingness to learn new systems",
        "Excellent communication skills",
        "Ability to work in a fast-paced environment",
      ],
    },
    {
      id: 6,
      title: "Supply Chain Analyst",
      department: "Strategy",
      location: "Remote",
      type: "Full-time",
      salary: "$60,000 - $80,000",
      description:
        "Drive supply chain optimization initiatives. Analyze network performance, identify opportunities for improvement, and implement solutions that reduce costs and improve service.",
      requirements: [
        "4+ years of supply chain or logistics experience",
        "Advanced Excel skills and familiarity with BI tools",
        "Strong data analysis and visualization skills",
        "Experience with supply chain networks",
        "Bachelor's degree in Supply Chain, Operations, or related field",
      ],
    },
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description:
        "Comprehensive health, dental, and vision coverage for you and your family",
    },
    {
      icon: Briefcase,
      title: "Career Development",
      description:
        "Tuition reimbursement and professional development opportunities",
    },
    {
      icon: DollarSign,
      title: "Competitive Compensation",
      description: "Industry-leading salaries and annual performance bonuses",
    },
    {
      icon: Users,
      title: "Team Culture",
      description:
        "Collaborative environment with regular team events and social activities",
    },
    {
      icon: Zap,
      title: "Work-Life Balance",
      description: "Flexible work arrangements and generous time off",
    },
    {
      icon: Briefcase,
      title: "401(k) Matching",
      description: "Employer-matched 401(k) retirement plan",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-primary to-secondary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Join Our Team</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Build your career with Milestone Logistics. We're hiring talented
            professionals to help revolutionize the logistics industry.
          </p>
        </div>
      </section>

      {/* About Working Here */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Why Work at Milestone?
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                We're more than just a logistics company. We're innovators,
                problem-solvers, and partners in our clients' success. Our team
                is our greatest asset, and we invest in creating a workplace
                where talented individuals can thrive.
              </p>
              <ul className="space-y-3">
                {[
                  "Growing company with clear advancement opportunities",
                  "Work on meaningful projects that impact thousands of businesses",
                  "Collaborative team of industry experts",
                  "Modern technology and tools to do your best work",
                  "Company culture that values innovation and growth",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-accent text-2xl">✓</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Image
              src="/assets/placeholder.svg?key=team"
              alt="Our team"
              className="w-full h-96 object-cover rounded-xl shadow-lg"
              width={600}
              height={400}
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Benefits</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card
                  key={index}
                  className="text-center hover:shadow-lg transition-shadow"
                >
                  <CardHeader className="space-y-4">
                    <div className="flex justify-center">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Open Positions</h2>

          <div className="space-y-4">
            {jobOpenings.map((job) => (
              <Card
                key={job.id}
                className="overflow-hidden border-l-4 border-l-accent"
              >
                <button
                  onClick={() =>
                    setExpandedJob(expandedJob === job.id ? null : job.id)
                  }
                  className="w-full p-6 text-left hover:bg-secondary/5 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="mb-2">{job.title}</CardTitle>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Briefcase size={16} /> {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={16} /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign size={16} /> {job.salary}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge>{job.type}</Badge>
                      <span
                        className={`text-2xl transition-transform ${
                          expandedJob === job.id ? "rotate-180" : ""
                        }`}
                      >
                        ▼
                      </span>
                    </div>
                  </div>
                </button>

                {expandedJob === job.id && (
                  <CardContent className="space-y-4 border-t pt-6">
                    <p className="text-muted-foreground">{job.description}</p>

                    <div>
                      <h4 className="font-bold mb-3">Requirements:</h4>
                      <ul className="space-y-2">
                        {job.requirements.map((req, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-muted-foreground"
                          >
                            <span className="text-accent">•</span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button size="lg" className="gap-2">
                      Apply Now
                    </Button>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {jobOpenings.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No open positions at the moment. Check back soon!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-linear-to-r from-primary via-secondary to-accent text-primary-foreground py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
            Don't See Your Perfect Role?
          </h2>
          <p className="text-lg opacity-90 mb-8 text-black">
            We're always looking for talented individuals. Send us your resume
            and let us know what positions interest you.
          </p>
          <Button size="lg" variant="default">
            Send Your Resume
          </Button>
        </div>
      </section>
    </main>
  );
}
