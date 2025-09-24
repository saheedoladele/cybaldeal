import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Filter } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "@/hooks/use-toast";

const Shop = () => {
  const { dispatch } = useCart();
  const products = [
    {
      id: 1,
      title: "Surreal Dreamworld",
      price: "$49.99",
      category: "Abstract",
      featured: true,
      description:
        "An otherworldly abstract piece that takes you on a journey through imagination.",
    },
    {
      id: 2,
      title: "Colorful Circuitry",
      price: "$22.99",
      category: "Interactive",
      featured: false,
      description:
        "Dynamic digital circuits that pulse with vibrant colors and energy.",
    },
    {
      id: 3,
      title: "Serene Ocean Waves",
      price: "$18.99",
      category: "Abstract",
      featured: false,
      description: "Peaceful waves captured in stunning digital brushstrokes.",
    },
    {
      id: 4,
      title: "Futuristic Cityscape",
      price: "$34.99",
      category: "Futuristic",
      featured: true,
      description:
        "A glimpse into tomorrow's urban landscape with neon lights.",
    },
    {
      id: 5,
      title: "Neural Network",
      price: "$28.99",
      category: "Interactive",
      featured: false,
      description: "Visualizing the complexity of artificial intelligence.",
    },
    {
      id: 6,
      title: "Cosmic Harmony",
      price: "$39.99",
      category: "Abstract",
      featured: true,
      description:
        "Abstract representation of cosmic forces in perfect balance.",
    },
  ];

  const categories = ["All", "Abstract", "Futuristic", "Interactive", "Custom"];

  const handleAddToCart = (product: (typeof products)[0]) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        category: product.category,
        description: product.description,
      },
    });

    dispatch({ type: "OPEN_CART" });

    toast({
      title: "Added to cart!",
      description: `${product.title} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Digital Art <span className="text-glow text-primary">Shop</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Browse our complete collection of premium digital artwork
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between mb-12 gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  size="sm"
                  className={
                    category === "All"
                      ? "btn-cyber"
                      : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  <div className="relative overflow-hidden rounded-t-xl bg-cyber-gray/30 h-64 flex items-center justify-center">
                    <div className="text-muted-foreground text-sm">
                      Digital Art Preview
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {product.title}
                    </CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {product.category}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">
                      {product.price}
                    </span>
                    <Button
                      size="sm"
                      className="btn-cyber"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-16">
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Load More Products
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
