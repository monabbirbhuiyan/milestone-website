import Link from "next/link";
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-primary">
                M
              </div>
              <h3 className="font-bold text-lg">Milestone Logistics</h3>
            </div>
            <p className="text-sm opacity-90">
              Professional 3PL logistics solutions for e-commerce businesses
              worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="hover:text-accent transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="hover:text-accent transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-accent transition-colors"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  3PL Solutions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Warehousing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Inventory Management
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Delivery Services
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0" />
                <span>info@milestonelogistics.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>123 Logistics Way, Commerce City, CA 90001</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links and Copyright */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex justify-between items-center flex-col md:flex-row gap-4">
            <p className="text-sm opacity-80">
              © 2025 Milestone Group Logistics. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
