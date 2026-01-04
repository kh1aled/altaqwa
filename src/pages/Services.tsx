import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/common/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "كفرات الركن",
    description:
      "نقدم مجموعة واسعة من كفرات الركن بتصاميم عصرية وألوان متنوعة تناسب جميع الأذواق. كفراتنا مصنوعة من أجود أنواع الأقمشة التي تتميز بالمتانة وسهولة التنظيف.",
    features: [
      "أقمشة عالية الجودة",
      "تصاميم عصرية متنوعة",
      "سهولة التنظيف",
      "مقاسات مختلفة",
      "ضمان على الجودة",
    ],
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=600&fit=crop",
  },
  {
    title: "الستائر",
    description:
      "ستائر فاخرة بأحدث التصاميم العالمية لتزيين نوافذكم وإضفاء لمسة جمالية على منزلكم. نوفر جميع أنواع الستائر من الكلاسيكية إلى العصرية.",
    features: [
      "تصاميم كلاسيكية وعصرية",
      "أقمشة فاخرة",
      "تركيب احترافي",
      "مقاسات حسب الطلب",
      "حماية من الشمس",
    ],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=600&fit=crop",
  },
  {
    title: "بياضات الركن",
    description:
      "وسائد وبطاطين مريحة وأنيقة لراحة مثالية في منزلكم. منتجاتنا مصنوعة من مواد طبيعية آمنة على البشرة وتوفر الدفء والراحة.",
    features: [
      "مواد طبيعية آمنة",
      "تصاميم أنيقة",
      "راحة فائقة",
      "سهولة الغسيل",
      "ألوان ثابتة",
    ],
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop",
  },
  {
    title: "الملايات",
    description:
      "ملايات قطنية فاخرة لنوم هادئ ومريح. نستخدم أجود أنواع القطن المصري لضمان نعومة استثنائية ومتانة طويلة الأمد.",
    features: [
      "قطن مصري فاخر",
      "نعومة استثنائية",
      "مقاومة للانكماش",
      "ألوان متعددة",
      "مقاسات متنوعة",
    ],
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop",
  },
  {
    title: "تجديد الأرائك",
    description:
      "خدمة احترافية لتجديد وإعادة تأهيل الأرائك القديمة لتبدو كالجديدة. نقوم بتغيير القماش وإصلاح الهيكل وتجديد الحشوات.",
    features: [
      "تغيير كامل للقماش",
      "إصلاح الهيكل",
      "تجديد الحشوات",
      "تصميم حسب الطلب",
      "ضمان على العمل",
    ],
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&h=600&fit=crop",
  },
];

const Services = () => {
  return (
    <>
      <Helmet>
        <title>خدماتنا | التقوى للمفروشات</title>
        <meta
          name="description"
          content="اكتشف خدماتنا المتميزة: كفرات الركن، الستائر، البياضات، الملايات، وتجديد الأرائك بأعلى جودة"
        />
        <link rel="canonical" href="/services" />
      </Helmet>

      <Layout>
        <PageHeader
          title="خدماتنا"
          subtitle="مجموعة متكاملة من خدمات المفروشات المنزلية"
          backgroundImage="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200"
        />

        {/* Services List */}
        <section className="py-20 bg-background">
          <div className="container">
            <div className="space-y-20">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image */}
                  <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="rounded-3xl overflow-hidden shadow-medium">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold/20 rounded-full blur-2xl" />
                    <div className="absolute -top-4 -left-4 w-32 h-32 bg-emerald/10 rounded-full blur-2xl" />
                  </div>

                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <span className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-sm font-medium mb-4">
                      خدماتنا
                    </span>
                    <h2 className="text-3xl font-bold text-foreground mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-3">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                          <span className="text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </Layout>
    </>
  );
};

export default Services;
