import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative bg-linear-to-r from-primary via-primary to-secondary text-primary-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <Badge
                variant="secondary"
                className="px-4 py-2 text-sm text-primary"
              >
                Trusted by 500+ Businesses
              </Badge>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
              Streamline Your Logistics
            </h1>

            <p className="text-xl opacity-90 text-balance">
              Professional 3PL solutions that simplify supply chain management
              for e-commerce businesses. We handle warehousing, inventory, and
              delivery so you can focus on growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-accent text-primary hover:opacity-90"
              >
                Get Free Quote
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-accent text-accent hover:bg-accent/10"
                asChild
              >
                <Link href="/about" className="text-primary">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 text-sm">
              <div>
                <div className="text-3xl font-bold text-accent">500+</div>
                <div className="opacity-80">Active Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">50M+</div>
                <div className="opacity-80">Packages Shipped</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">24/7</div>
                <div className="opacity-80">Support</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full min-h-96">
            <Image
              src="/assets/warehouse-with-organized-packages-and-forklift-ope.jpg"
              alt="Warehouse operations"
              fill
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div
        className="absolute bottom-0 left-0 w-full h-16 bg-background"
        style={{
          clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 100%)",
        }}
      ></div>
    </section>
  );
}
