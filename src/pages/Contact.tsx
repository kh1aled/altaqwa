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
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3506.735042195686!2d30.844243!3d28.487525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDI5JzE1LjEiTiAzMMKwNTAnMzkuMyJF!5e0!3m2!1sen!2seg!4v1767647732813!5m2!1sen!2seg"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقعنا على الخريطة"
              />
              {/* <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3506.735042195686!2d30.844243!3d28.487525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDI5JzE1LjEiTiAzMMKwNTAnMzkuMyJF!5e0!3m2!1sen!2seg!4v1767647732813!5m2!1sen!2seg"
                width="600"
                height="450"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe> */}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;
