export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-widest text-secondary font-medium">
              Baked Fresh Every Morning
            </p>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-foreground">
              Freshly baked goodness from Blessed Treat in Abeokuta.
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-lg">
              Handcrafted with love, baked with passion. Every bite tells a story of quality ingredients and traditional baking methods.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="bg-accent hover:bg-primary text-white px-8 py-3 rounded-md text-lg font-medium transition-all hover:shadow-lg">
                Browse Products
              </button>
              <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-md text-lg font-medium transition-all">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative aspect-square md:aspect-auto md:h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl"></div>
            <div className="absolute top-8 right-8 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="relative w-full h-full bg-gradient-to-br from-secondary/30 to-accent/20 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <p className="text-6xl mb-2">🎂</p>
                <p className="text-foreground font-serif text-2xl">Happy Birthday</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
