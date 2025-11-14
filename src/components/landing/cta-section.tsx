export default function CTASection() {
  return (
    <section className="bg-linear-to-r from-secondary to-accent text-primary-foreground py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
          Ready to Optimize Your Supply Chain?
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto text-black">
          Join hundreds of e-commerce businesses that trust Milestone Logistics
          for their fulfillment needs.
        </p>
        <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:opacity-90 y font-bold text-lg hover:scale-105 transform transition-transform">
          Schedule a Demo Today
        </button>
      </div>
    </section>
  );
}
