import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import abstractArt from "@/assets/art-1.jpeg";
import futuristicArt from "@/assets/art-1.jpeg";
import interactiveArt from "@/assets/art-1.jpeg";
import customArt from "@/assets/art-1.jpeg";

const ArtCollection = () => {
  const collections = [
    {
      title: "Abstract Digital Art",
      description:
        "Bold and imaginative pieces that evoke emotion and provoke thought.",
      image: abstractArt,
      alt: "Abstract digital art with vibrant neon colors",
    },
    {
      title: "Futuristic Designs",
      description:
        "Digital landscapes, sci-fi inspired visuals, and innovative designs for a glimpse into the future.",
      image: futuristicArt,
      alt: "Futuristic cityscape with neon lighting",
    },
    {
      title: "Interactive Art",
      description:
        "Engage with dynamic pieces that change and evolve based on your interaction or environment.",
      image: interactiveArt,
      alt: "Interactive digital art visualization",
    },
    {
      title: "Custom Creations",
      description:
        "Work directly with our artists to bring your vision to life through personalized digital art.",
      image: customArt,
      alt: "Custom digital art creation process",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-cyber-dark/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Art <span className="text-glow text-primary">Collection</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore a diverse range of digital art pieces crafted by talented
            artists
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection, index) => (
            <Card
              key={index}
              className="card-cyber group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={collection.image}
                    alt={collection.alt}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl mb-3 text-glow group-hover:text-primary transition-colors">
                  {collection.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {collection.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArtCollection;
