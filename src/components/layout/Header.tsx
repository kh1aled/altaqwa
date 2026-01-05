import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "الرئيسية", path: "/" },
  { name: "من نحن", path: "/about" },
  { name: "خدماتنا", path: "/services" },
  { name: "معرض الأعمال", path: "/gallery" },
  { name: "تواصل معنا", path: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-warm-white/95 backdrop-blur-md border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            {/* <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center"> */}
              {/* <span className="text-primary-foreground font-bold text-xl">ت</span> */}
            {/* </div> */}
            
              {/* <img className="w-12 h-12" src="/favicon.png" alt="التقوي للمفروشات"/> */}
            <img className="" src="/favicon.png" alt="التقوي للمفروشات"/>
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg text-foreground">التقوى للمفروشات</h1>
              <p className="text-xs text-muted-foreground">أناقة وراحة لمنزلك</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname === item.path
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="hero" size="default" asChild>
              <a href="tel:+0114936339" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>اتصل الآن</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-up">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === item.path
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Button variant="hero" className="mt-2" asChild>
                <a href="tel:+0114936339" className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>اتصل الآن</span>
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
