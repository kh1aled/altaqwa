import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/common/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>تواصل معنا | التقوى للمفروشات</title>
        <meta
          name="description"
          content="تواصل مع التقوى للمفروشات للاستفسار عن خدماتنا أو طلب عرض أسعار. نحن هنا لخدمتكم"
        />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <Layout>
        <PageHeader
          title="تواصل معنا"
          subtitle="نحن سعداء بخدمتكم والإجابة على استفساراتكم"
          backgroundImage="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200"
        />

        <ContactForm />

        {/* Map Section */}
        <section className="py-12 bg-cream">
          <div className="container">
            <div className="rounded-2xl overflow-hidden shadow-soft h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3622.847!2d46.675!3d24.713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ2LjgiTiA0NsKwNDAnMzAuMCJF!5e0!3m2!1sen!2ssa!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقعنا على الخريطة"
              />
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;
