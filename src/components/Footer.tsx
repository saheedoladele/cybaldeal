import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-cyber-darker border-t border-border/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-cyber-green-glow rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-xl">C</span>
              </div>
              <span className="text-3xl font-bold text-glow">CyberDeal</span>
            </Link>
            
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
              Discover unique digital art pieces that inspire creativity. Premium digital artwork 
              from talented artists featuring abstract, futuristic, interactive and custom designs.
            </p>

            <div className="text-sm text-muted-foreground">
              ©CyberDeal 2025. All Rights Reserved.
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary">Legal</h3>
            <div className="space-y-3 flex flex-col">
              <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link to="/refund" className="text-muted-foreground hover:text-primary transition-colors">
                Refund Policy
              </Link>
              <Link to="/licenses" className="text-muted-foreground hover:text-primary transition-colors">
                Licenses
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm">
                  Block 9, flat 203, L.S.G Housing Scheme<br />
                  Anthony Okojie Road, Sangotedo Lagos
                </span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm">+234 201 330 9184</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-sm">support.desk@cyberdeal.store</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;