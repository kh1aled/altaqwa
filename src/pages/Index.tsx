import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { CTASection } from "@/components/sections/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>التقوى للمفروشات | كفرات الركن والستائر والبياضات</title>
        <meta
          name="description"
          content="التقوى للمفروشات - نقدم أفضل كفرات الركن والستائر والبياضات وخدمة تجديد الأرائك بجودة عالية وأسعار منافسة في المملكة العربية السعودية"
        />
        <meta
          name="keywords"
          content="مفروشات، كفرات ركن، ستائر، بياضات، ملايات، تجديد أرائك، السعودية"
        />
        <link rel="canonical" href="/" />
      </Helmet>

      <Layout>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <GallerySection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
