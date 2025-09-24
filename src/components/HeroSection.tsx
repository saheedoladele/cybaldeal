import { Button } from "@/components/ui/button";
import heroArtist from "@/assets/hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroArtist}
          alt="Digital artist creating stunning digital art"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Discover Unique{" "}
            <span className="text-glow bg-gradient-to-r from-primary to-cyber-green-glow bg-clip-text text-transparent">
              Digital Art
            </span>{" "}
            Pieces That Inspire Creativity
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            At CyberDeal, we specialize in creating stunning digital art that
            blends innovation, imagination, and technology. Our curated
            collection features exclusive, high-quality digital artwork designed
            to captivate and elevate your space.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-cyber text-lg px-8 py-4">
              Get Started Now
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              View Gallery
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-cyber-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-cyber-green-glow/10 rounded-full blur-xl animate-cyber-pulse"></div>
    </section>
  );
};

export default HeroSection;
