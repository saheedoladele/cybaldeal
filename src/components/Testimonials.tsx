import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      content:
        "A Game-Changer for Our Office. We recently revamped our office space, and CyberDeal's digital art pieces played a pivotal role in transforming our environment. The vibrant colors and modern designs completely elevated our workspace, making it more engaging and inspiring for the team.",
      author: "Jessica Green",
      role: "Operations Manager",
      company: "InnovateTech Solutions",
      rating: 5,
    },
    {
      content:
        "Unique, Affordable, and High-Quality. I've been a fan of digital art for years, but CyberDeal truly exceeded my expectations. The collection they offer is diverse, and the quality of the artwork is exceptional for the price. I purchased a few pieces for my home office, and they've completely changed the way I feel when I work.",
      author: "Michael Brooks",
      role: "Freelance Designer",
      company: "",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-cyber-dark/10 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our{" "}
            <span className="text-glow text-primary">Customers Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="card-cyber animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-8">
                {/* Rating */}
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-primary text-primary"
                    />
                  ))}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-lg leading-relaxed mb-6 text-foreground">
                  "{testimonial.content}"
                </blockquote>

                {/* Author Info */}
                <div className="border-t border-border/20 pt-6">
                  <div className="font-semibold text-primary text-lg">
                    {testimonial.author}
                  </div>
                  <div className="text-muted-foreground">
                    {testimonial.role}
                    {testimonial.company && (
                      <>
                        <br />
                        <span className="text-sm">{testimonial.company}</span>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
