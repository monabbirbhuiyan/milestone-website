export default function StatsSection() {
  const stats = [
    {
      label: "Years of Experience",
      value: "15+",
      detail: "Serving logistics industry",
    },
    {
      label: "Warehouses Nationwide",
      value: "12",
      detail: "Strategic locations across US",
    },
    {
      label: "Daily Shipments",
      value: "10K+",
      detail: "Processed and delivered",
    },
    {
      label: "Uptime Guarantee",
      value: "99.9%",
      detail: "System reliability",
    },
  ];

  return (
    <section className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                {stat.value}
              </div>
              <div className="font-bold text-lg mb-1">{stat.label}</div>
              <div className="text-sm opacity-80">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
