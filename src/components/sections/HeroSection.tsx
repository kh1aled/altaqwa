import { ArrowLeft, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-hero pattern-overlay overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald/10 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-right">
            <div className="inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full mb-6 animate-fade-up">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-foreground">أناقة وجودة منذ أكثر من 15 عاماً</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              نحول منزلك إلى
              <span className="block text-gradient">واحة من الراحة والجمال</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              نقدم لكم أفضل المفروشات المنزلية من كفرات الركن والستائر والبياضات، مع خدمة تجديد الأرائك القديمة بأعلى جودة وأفضل الأسعار.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="xl" asChild>
                <Link to="/services" className="flex items-center gap-2">
                  <span>اكتشف خدماتنا</span>
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/contact">تواصل معنا</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <div className="text-center lg:text-right">
                <div className="text-3xl font-bold text-primary">+15</div>
                <div className="text-sm text-muted-foreground">سنة خبرة</div>
              </div>
              <div className="text-center lg:text-right">
                <div className="text-3xl font-bold text-primary">+5000</div>
                <div className="text-sm text-muted-foreground">عميل سعيد</div>
              </div>
              <div className="text-center lg:text-right">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">رضا العملاء</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-medium">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop"
                alt="أريكة فاخرة في غرفة معيشة أنيقة"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-dark/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-medium border border-border animate-float">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-gold" />
                </div>
                <div>
                  <div className="font-bold text-foreground">ضمان الجودة</div>
                  <div className="text-sm text-muted-foreground">منتجات عالية الجودة</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
