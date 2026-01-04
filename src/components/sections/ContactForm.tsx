import { useState } from "react";
import { Send, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: Phone,
    title: "الهاتف",
    value: "+966 50 000 0000",
    href: "tel:+966500000000",
  },
  {
    icon: Mail,
    title: "البريد الإلكتروني",
    value: "info@altaqwa.com",
    href: "mailto:info@altaqwa.com",
  },
  {
    icon: MapPin,
    title: "العنوان",
    value: "المملكة العربية السعودية",
    href: null,
  },
  {
    icon: Clock,
    title: "ساعات العمل",
    value: "السبت - الخميس: 9 ص - 10 م",
    href: null,
  },
];

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً");
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <span className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-sm font-medium mb-4">
              تواصل معنا
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              نحن هنا لمساعدتك
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              لا تتردد في التواصل معنا لأي استفسار أو طلب. فريقنا جاهز لخدمتكم على مدار الساعة.
            </p>

            <div className="grid gap-6">
              {contactInfo.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:shadow-soft transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{item.title}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                        dir={item.title === "الهاتف" ? "ltr" : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-medium text-foreground">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-card p-8 rounded-2xl shadow-soft border border-border">
            <h3 className="text-xl font-bold text-foreground mb-6">أرسل لنا رسالة</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    الاسم الكامل
                  </label>
                  <Input
                    required
                    placeholder="أدخل اسمك"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    رقم الهاتف
                  </label>
                  <Input
                    required
                    type="tel"
                    placeholder="05xxxxxxxx"
                    dir="ltr"
                    className="text-right"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  البريد الإلكتروني
                </label>
                <Input
                  type="email"
                  placeholder="example@email.com"
                  dir="ltr"
                  className="text-right"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  رسالتك
                </label>
                <Textarea
                  required
                  placeholder="اكتب رسالتك هنا..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <Button variant="hero" size="lg" className="w-full" type="submit">
                <Send className="w-4 h-4" />
                <span>إرسال الرسالة</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
