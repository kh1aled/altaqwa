import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "كفرات الركن",
    description: "كفرات أنيقة لحماية وتجميل أرائككم بتصاميم عصرية وألوان متنوعة",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=300&fit=crop",
    icon: "🛋️",
  },
  {
    title: "الستائر",
    description: "ستائر فاخرة بأحدث التصاميم لتزيين نوافذكم وإضفاء لمسة جمالية",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=300&fit=crop",
    icon: "🪟",
  },
  {
    title: "بياضات الركن",
    description: "وسائد وبطاطين مريحة وأنيقة لراحة مثالية في منزلكم",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop",
    icon: "🛏️",
  },
  {
    title: "الملايات",
    description: "ملايات قطنية فاخرة لنوم هادئ ومريح بجودة عالية",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
    icon: "✨",
  },
  {
    title: "تجديد الأرائك",
    description: "خدمة تجديد وإعادة تأهيل الأرائك القديمة لتبدو كالجديدة",
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop",
    icon: "🔧",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-gradient-section">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-sm font-medium mb-4">
            خدماتنا
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            نقدم لكم أفضل الخدمات
          </h2>
          <p className="text-muted-foreground">
            مجموعة متكاملة من خدمات المفروشات المنزلية لتلبية جميع احتياجاتكم
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-4xl">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="hero" size="lg" asChild>
            <Link to="/services" className="flex items-center gap-2">
              <span>عرض جميع الخدمات</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
