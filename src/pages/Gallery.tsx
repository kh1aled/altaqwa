import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/common/PageHeader";
import { GallerySection } from "@/components/sections/GallerySection";
import { CTASection } from "@/components/sections/CTASection";

const Gallery = () => {
  return (
    <>
      <Helmet>
        <title>معرض الأعمال | التقوى للمفروشات</title>
        <meta
          name="description"
          content="تصفح معرض أعمالنا واكتشف جودة منتجاتنا وخدماتنا في مجال المفروشات المنزلية"
        />
        <link rel="canonical" href="/gallery" />
      </Helmet>

      <Layout>
        <PageHeader
          title="معرض الأعمال"
          subtitle="نفخر بعرض نماذج من أعمالنا المتميزة"
          backgroundImage="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200"
        />

        <GallerySection showAll />

        <CTASection />
      </Layout>
    </>
  );
};

export default Gallery;
