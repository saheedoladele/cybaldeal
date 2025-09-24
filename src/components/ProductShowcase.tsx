import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";

const ProductShowcase = () => {
  const products = [
    {
      id: 1,
      title: "Surreal Dreamworld",
      price: "$49.99",
      image: "/placeholder-art-1.jpg",
      category: "Abstract",
      featured: true
    },
    {
      id: 2,
      title: "Colorful Circuitry",
      price: "$22.99",
      image: "/placeholder-art-2.jpg",
      category: "Interactive",
      featured: false
    },
    {
      id: 3,
      title: "Serene Ocean Waves",
      price: "$18.99",
      image: "/placeholder-art-3.jpg",
      category: "Abstract",
      featured: false
    },
    {
      id: 4,
      title: "Futuristic Cityscape",
      price: "$34.99",
      image: "/placeholder-art-4.jpg",
      category: "Futuristic",
      featured: true
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-cyber-dark/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Shop Our Art <span className="text-glow text-primary">Collection</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Premium digital artwork available for instant download
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product, index) => (
            <Card 
              key={product.id} 
              className="card-cyber group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="p-0 relative">
                {product.featured && (
                  <Badge className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                )}
                <div className="relative overflow-hidden rounded-t-xl bg-cyber-gray/30 h-48 flex items-center justify-center">
                  <div className="text-muted-foreground text-sm">Digital Art Preview</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {product.title}
                  </CardTitle>
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary">{product.price}</span>
                  <Button size="sm" className="btn-cyber">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;