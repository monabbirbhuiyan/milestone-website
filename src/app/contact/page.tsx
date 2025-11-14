"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", company: "", message: "" });
    }, 3000);
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-primary to-secondary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Have questions? Our dedicated team is here to help. Contact us today
            for logistics solutions tailored to your business.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: Phone,
                title: "Phone",
                content: "+1 (555) 123-4567",
                subtext: "Mon-Fri, 9AM-6PM EST",
              },
              {
                icon: Mail,
                title: "Email",
                content: "info@milestonelogistics.com",
                subtext: "We respond within 2 hours",
              },
              {
                icon: MapPin,
                title: "Address",
                content: "123 Logistics Way",
                subtext: "Commerce City, CA 90001",
              },
              {
                icon: Clock,
                title: "Support",
                content: "24/7 Customer Support",
                subtext: "Always here for you",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={index}
                  className="text-center border-l-4 border-l-accent"
                >
                  <CardHeader className="space-y-4">
                    <div className="flex justify-center">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    <p className="font-semibold text-foreground">
                      {item.content}
                    </p>
                    <CardDescription>{item.subtext}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-16 md:py-24 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Send Us a Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Company
                  </label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Message *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell us about your logistics needs..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gap-2">
                  <Send size={20} />
                  Send Message
                </Button>

                {submitted && (
                  <div className="p-4 bg-green-100 text-green-800 rounded-lg text-center">
                    Thank you! We'll get back to you soon.
                  </div>
                )}
              </form>
            </div>

            {/* Map/Image */}
            <div className="space-y-6">
              <div className="h-96 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/assets/placeholder.svg?key=map"
                  alt="Office location"
                  className="w-full h-full object-cover"
                  width={600}
                  height={400}
                />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Offices</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="pb-4 border-b border-border">
                    <p className="font-bold mb-1">Headquarters</p>
                    <CardDescription>
                      123 Logistics Way
                      <br />
                      Commerce City, CA 90001
                      <br />
                      +1 (555) 123-4567
                    </CardDescription>
                  </div>
                  <div className="pb-4 border-b border-border">
                    <p className="font-bold mb-1">East Coast Distribution</p>
                    <CardDescription>
                      456 Supply Avenue
                      <br />
                      Newark, NJ 07102
                      <br />
                      +1 (555) 234-5678
                    </CardDescription>
                  </div>
                  <div>
                    <p className="font-bold mb-1">Midwest Hub</p>
                    <CardDescription>
                      789 Transport Road
                      <br />
                      Chicago, IL 60601
                      <br />
                      +1 (555) 345-6789
                    </CardDescription>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "How quickly can you onboard a new client?",
                a: "Typically, we can have a new client up and running within 5-7 business days after signing. We provide dedicated onboarding support throughout the process.",
              },
              {
                q: "What platforms do you integrate with?",
                a: "We seamlessly integrate with Shopify, WooCommerce, BigCommerce, Amazon, and most major e-commerce platforms. Custom integrations are also available.",
              },
              {
                q: "Do you offer real-time inventory tracking?",
                a: "Yes, our advanced system provides real-time inventory visibility and automated alerts for inventory levels, ensuring you never stockout unexpectedly.",
              },
              {
                q: "What is your service coverage area?",
                a: "We operate nationwide with 12 strategic warehouse locations, providing coverage across the entire United States with fast delivery times.",
              },
            ].map((item, index) => (
              <Card key={index} className="cursor-pointer group">
                <details className="w-full">
                  <summary className="p-6 flex items-center justify-between font-bold text-lg hover:bg-secondary/5">
                    {item.q}
                    <span className="text-accent group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <CardContent className="pb-6 pt-0 border-t">
                    {item.a}
                  </CardContent>
                </details>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
