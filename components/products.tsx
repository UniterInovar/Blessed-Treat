export default function Products() {
  const products = [
    {
      id: 1,
      name: "Custom Cakes",
      description: "Beautifully designed custom cakes for every occasion",
      icon: "🎂",
    },
    {
      id: 2,
      name: "Pastries",
      description: "Buttery, flaky pastries baked fresh daily",
      icon: "🥐",
    },
    {
      id: 3,
      name: "Bread Loaves",
      description: "Artisanal bread made with traditional techniques",
      icon: "🍞",
    },
    {
      id: 4,
      name: "Cookies & Treats",
      description: "Delicious cookies and bite-sized sweet treats",
      icon: "🍪",
    },
    {
      id: 5,
      name: "Cupcakes",
      description: "Individually decorated cupcakes for any celebration",
      icon: "🧁",
    },
    {
      id: 6,
      name: "Seasonal Specials",
      description: "Limited edition flavors and festive offerings",
      icon: "✨",
    },
  ];

  return (
    <section id="products" className="py-20 md:py-32 bg-gradient-to-b from-transparent to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Our Delicious Selection
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            From custom cakes to fresh pastries, every item is crafted with the finest ingredients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group bg-white p-8 rounded-xl border border-secondary/10 hover:border-accent hover:shadow-xl transition-all">
              <div className="text-5xl mb-4">{product.icon}</div>
              <h3 className="font-serif text-2xl text-foreground mb-3">{product.name}</h3>
              <p className="text-foreground/70 mb-6">{product.description}</p>
              <button className="text-accent font-medium hover:text-primary transition-colors inline-flex items-center gap-2 group/btn">
                Learn More
                <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
