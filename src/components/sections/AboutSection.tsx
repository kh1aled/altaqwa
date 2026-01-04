import { CheckCircle2 } from "lucide-react";

const features = [
  "خبرة تمتد لأكثر من 15 عاماً",
  "فريق عمل متخصص ومحترف",
  "أسعار منافسة وجودة عالية",
  "خدمة عملاء متميزة",
  "ضمان على جميع المنتجات",
  "توصيل لجميع المناطق",
];

export function AboutSection() {
  return (
    <section className="py-20 bg-background pattern-overlay">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=300&fit=crop"
                    alt="غرفة معيشة أنيقة"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop"
                    alt="تفاصيل أريكة فاخرة"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400&h=400&fit=crop"
                    alt="غرفة نوم مريحة"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop"
                    alt="ستائر أنيقة"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-8 py-4 rounded-2xl shadow-medium">
              <div className="text-center">
                <div className="text-3xl font-bold">+15</div>
                <div className="text-sm">سنة خبرة</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-sm font-medium mb-4">
              من نحن
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              التقوى للمفروشات
              <span className="block text-gold mt-2">شريككم في تأثيث المنزل</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              نحن شركة متخصصة في مجال المفروشات المنزلية، نسعى دائماً لتقديم أفضل المنتجات والخدمات لعملائنا الكرام. نؤمن بأن المنزل هو مملكة الراحة، ولذلك نحرص على توفير كل ما يلزم لجعل منزلكم مكاناً مريحاً وأنيقاً.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              بخبرتنا الطويلة في هذا المجال، نضمن لكم جودة عالية في جميع منتجاتنا مع أسعار تنافسية تناسب الجميع.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
