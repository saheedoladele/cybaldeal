import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Download, Star, Shield } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Innovative & Cutting-Edge",
      description: "Our art reflects the latest trends in digital design, offering you something truly unique."
    },
    {
      icon: <Download className="w-8 h-8 text-primary" />,
      title: "High-Quality Digital Files",
      description: "Receive crisp, high-resolution files that can be printed in various sizes or displayed on digital frames."
    },
    {
      icon: <Star className="w-8 h-8 text-primary" />,
      title: "Exclusive Pieces",
      description: "Each artwork is crafted with originality and offered in limited quantities, making it truly special."
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Easy Access & Instant Downloads",
      description: "Enjoy a seamless purchasing experience with instant access to your artwork upon purchase."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-cyber-dark/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-glow text-primary">CyberDeal?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From abstract compositions to futuristic designs, each piece is a unique blend of artistic 
            vision and technological expertise. Our art is created by talented digital artists who push 
            the boundaries of creativity, offering a fresh perspective on modern art.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="card-cyber text-center group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors glow-cyber">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;