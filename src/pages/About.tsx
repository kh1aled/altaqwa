import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/common/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { CTASection } from "@/components/sections/CTASection";
import { Award, Users, Clock, Shield } from "lucide-react";

const stats = [
  {
    icon: Clock,
    value: "+15",
    label: "سنة خبرة",
  },
  {
    icon: Users,
    value: "+5000",
    label: "عميل سعيد",
  },
  {
    icon: Award,
    value: "+10000",
    label: "مشروع منجز",
  },
  {
    icon: Shield,
    value: "100%",
    label: "ضمان الجودة",
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>من نحن | التقوى للمفروشات</title>
        <meta
          name="description"
          content="تعرف على التقوى للمفروشات - خبرة أكثر من 15 عاماً في مجال المفروشات المنزلية، نقدم أفضل الخدمات بجودة عالية"
        />
        <link rel="canonical" href="/about" />
      </Helmet>

      <Layout>
        <PageHeader
          title="من نحن"
          subtitle="تعرف على قصتنا ورسالتنا في خدمة منازلكم"
          backgroundImage="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200"
        />

        {/* Stats Section */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-6 bg-card rounded-2xl border border-border shadow-soft"
                >
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AboutSection />

        {/* Mission Section */}
        <section className="py-20 bg-cream">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-sm font-medium mb-4">
                رسالتنا
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                نسعى لتحويل كل منزل إلى واحة من الراحة والجمال
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                نؤمن بأن المنزل هو المكان الذي يجب أن يشعر فيه كل فرد بالراحة والسعادة. لذلك نعمل بجد لتوفير أفضل المفروشات التي تجمع بين الجودة والأناقة والسعر المناسب. هدفنا هو أن نكون الخيار الأول لكل عائلة تبحث عن التميز في تأثيث منزلها.
              </p>
            </div>
          </div>
        </section>

        <CTASection />
      </Layout>
    </>
  );
};

export default About;
