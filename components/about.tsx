export default function About() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative aspect-square md:aspect-auto md:h-96 order-2 md:order-1">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl"></div>
            <div className="absolute bottom-8 left-8 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-primary/30 to-secondary/20 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <p className="text-6xl mb-2">👨‍🍳</p>
                <p className="text-foreground font-serif text-xl">Crafted with Care</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6 order-1 md:order-2">
            <p className="text-sm uppercase tracking-widest text-secondary font-medium">
              About Blessed Treat
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight text-foreground">
              Baking Excellence Since Day One
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Blessed Treat began with a simple dream: to bring joy to Abeokuta through exceptional baked goods. Every product we create reflects our commitment to quality, taste, and customer satisfaction.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              We use only premium ingredients, traditional baking methods, and a touch of love in every batch. From custom cakes for special occasions to fresh daily pastries, we&apos;re here to make your moments sweeter.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="space-y-2">
                <p className="text-3xl font-bold text-accent">100%</p>
                <p className="text-foreground/70">Fresh Ingredients</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-accent">500+</p>
                <p className="text-foreground/70">Happy Customers</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-accent">24/7</p>
                <p className="text-foreground/70">Custom Orders</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-accent">5⭐</p>
                <p className="text-foreground/70">Customer Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
