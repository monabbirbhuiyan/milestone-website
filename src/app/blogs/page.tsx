import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export default function Blogs() {
  const blogPosts = [
    {
      id: 1,
      title: "The Complete Guide to 3PL Logistics in 2025",
      excerpt:
        "Learn everything about third-party logistics and how it can transform your e-commerce business operations.",
      category: "Logistics",
      date: "January 15, 2025",
      readTime: "8 min read",
      image: "/placeholder.svg?key=blog1",
    },
    {
      id: 2,
      title: "Optimizing Warehouse Operations for Maximum Efficiency",
      excerpt:
        "Discover proven strategies to streamline your warehouse processes and reduce operational costs significantly.",
      category: "Operations",
      date: "January 10, 2025",
      readTime: "6 min read",
      image: "/placeholder.svg?key=blog2",
    },
    {
      id: 3,
      title: "Inventory Management Best Practices for E-Commerce",
      excerpt:
        "Essential tips and tools for maintaining optimal inventory levels and preventing stockouts.",
      category: "Inventory",
      date: "January 5, 2025",
      readTime: "7 min read",
      image: "/placeholder.svg?key=blog3",
    },
    {
      id: 4,
      title: "How Last-Mile Delivery Impacts Customer Satisfaction",
      excerpt:
        "Understanding the critical role of last-mile logistics in delivering exceptional customer experiences.",
      category: "Delivery",
      date: "December 28, 2024",
      readTime: "5 min read",
      image: "/placeholder.svg?key=blog4",
    },
    {
      id: 5,
      title: "Scaling Your E-Commerce Business with Smart Logistics",
      excerpt:
        "Strategies to grow your business while maintaining logistics efficiency and customer satisfaction.",
      category: "Growth",
      date: "December 20, 2024",
      readTime: "9 min read",
      image: "/placeholder.svg?key=blog5",
    },
    {
      id: 6,
      title: "The Future of Logistics Technology and Automation",
      excerpt:
        "Exploring emerging technologies that are revolutionizing the logistics and supply chain industry.",
      category: "Technology",
      date: "December 15, 2024",
      readTime: "10 min read",
      image: "/placeholder.svg?key=blog6",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-primary to-secondary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Insights & Articles
          </h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Stay updated with the latest trends, tips, and strategies in
            logistics and supply chain management.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="overflow-hidden shadow-lg grid md:grid-cols-2">
            <img
              src="/assets/placeholder.svg?key=featured"
              alt="Featured blog"
              className="h-80 w-full object-cover"
            />
            <CardHeader className="space-y-4">
              <Badge className="w-fit" variant="default">
                Featured
              </Badge>
              <CardTitle className="text-3xl">
                The Complete Guide to 3PL Logistics in 2025
              </CardTitle>
              <CardDescription className="text-base">
                Learn everything about third-party logistics and how it can
                transform your e-commerce business operations. In this
                comprehensive guide, we cover industry best practices, emerging
                trends, and actionable strategies.
              </CardDescription>
              <div className="flex items-center gap-4">
                <Calendar size={18} className="text-primary" />
                <span className="text-sm">January 15, 2025</span>
              </div>
              <Button className="w-fit gap-2">
                Read Article <ArrowRight size={20} />
              </Button>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 md:py-24 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Latest Articles</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={"/assets/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    fill
                  />
                  <div className="absolute top-4 right-4">
                    <Badge>{post.category}</Badge>
                  </div>
                </div>

                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar size={16} /> {post.date}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                  <Button variant="ghost" className="gap-2 p-0 h-auto">
                    Read More <ArrowRight size={18} />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-linear-to-r from-primary via-secondary to-accent text-primary-foreground py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4 text-primary">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-lg opacity-90 mb-8 text-black">
            Get the latest logistics insights, industry trends, and exclusive
            updates delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-foreground border-primary"
              required
            />
            <Button
              type="submit"
              variant="default"
              className="px-6 py-3 rounded-lg "
            >
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </main>
  );
}
