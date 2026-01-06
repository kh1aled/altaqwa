import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const quickLinks = [
  { name: "الرئيسية", path: "/" },
  { name: "من نحن", path: "/about" },
  { name: "خدماتنا", path: "/services" },
  { name: "معرض الأعمال", path: "/gallery" },
  { name: "تواصل معنا", path: "/contact" },
];

const services = [
  "كفرات الركن",
  "الستائر",
  "بياضات الركن",
  "الملايات",
  "تجديد الأرائك",
];

export function Footer() {
  return (
    <footer className="bg-emerald-dark text-primary-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">ت</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">التقوى للمفروشات</h3>
                <p className="text-sm text-primary-foreground/70">أناقة وراحة لمنزلك</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              نقدم أفضل خدمات المفروشات المنزلية بجودة عالية وأسعار منافسة. خبرة تمتد لأكثر من 15 عاماً في خدمة عملائنا الكرام.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">روابط سريعة</h4>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-primary-foreground/80 hover:text-gold transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">خدماتنا</h4>
            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li
                  key={service}
                  className="text-primary-foreground/80 text-sm"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">تواصل معنا</h4>
            <div className="flex flex-col gap-4">
              <a
                href="tel:+0114936339"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-gold transition-colors text-sm"
              >
                <Phone className="w-5 h-5" />
                <span dir="ltr">01149236339</span>
              </a>
              <a
                href="mailto:info@altaqwa.com"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-gold transition-colors text-sm"
              >
                <Mail className="w-5 h-5" />
                <span>afaf38134@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-primary-foreground/80 text-sm">
                <MapPin className="w-5 h-5 shrink-0" />
                <span>مركز بني مزار المنيا</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80 text-sm">
                <Clock className="w-5 h-5 shrink-0" />
                <span>السبت - الخميس: 9 ص - 10 م</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} التقوى للمفروشات. جميع الحقوق محفوظة.
          </p>
          <p className="text-primary-foreground/60 text-sm">
             تم تصميم وتطوير الموقع بواسطة المهندس خالد حمدي 01159107545
          </p>
        </div>
      </div>
    </footer>
  );
}
