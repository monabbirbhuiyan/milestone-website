import {
  Truck,
  Package,
  Warehouse,
  BarChart3,
  MapPin,
  Lock,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ServicesGrid() {
  const services = [
    {
      icon: Truck,
      title: "Last Mile Delivery",
      description:
        "Fast and reliable delivery services with real-time tracking to ensure your customers receive orders on time.",
    },
    {
      icon: Warehouse,
      title: "Warehousing",
      description:
        "Climate-controlled warehouses with advanced security systems to store your inventory safely and efficiently.",
    },
    {
      icon: Package,
      title: "Inventory Management",
      description:
        "Real-time inventory tracking and management with automated alerts for optimal stock levels.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description:
        "Detailed insights into logistics performance with comprehensive analytics and reporting tools.",
    },
    {
      icon: MapPin,
      title: "3PL Solutions",
      description:
        "Complete third-party logistics support tailored for e-commerce and Shopify businesses.",
    },
    {
      icon: Lock,
      title: "Security",
      description:
        "Industry-leading security protocols to protect your valuable inventory and sensitive data.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive logistics solutions designed specifically for modern
            e-commerce businesses
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group border-transparent hover:border-accent transition-all hover:shadow-lg"
              >
                <CardHeader>
                  <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
