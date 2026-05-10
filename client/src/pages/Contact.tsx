import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { toast } from "sonner";

/**
 * CONTACT PAGE
 * Design: Corporate Minimalism with Technical Authority
 * Contact form and office information
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    // For now, we'll just show a success message
    if (formData.name && formData.email && formData.message) {
      toast.success("Mesajınız başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } else {
      toast.error("Lütfen tüm zorunlu alanları doldurunuz.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-14 sm:py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 sm:mb-6 text-foreground">
              İletişime Geçin
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl">
              Sorularınız, önerileriniz veya iş ortaklığı teklifleri için bize ulaşın.
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Ankara Office */}
              <div className="bg-secondary rounded-lg p-8">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <MapPin size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Ankara Ofisi</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">📍</span>
                    <span>Ankara, Akyurt/Çubuk</span>
                  </p>
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">📞</span>
                    <a href="tel:+905551234567" className="hover:text-primary transition-colors">
                      +90 (555) 123-4567
                    </a>
                  </p>
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">✉️</span>
                    <a href="mailto:ankara@aktas-grup.com" className="hover:text-primary transition-colors">
                      ankara@aktas-grup.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Antalya Office */}
              <div className="bg-secondary rounded-lg p-8">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <MapPin size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Antalya Ofisi</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">📍</span>
                    <span>Antalya</span>
                  </p>
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">📞</span>
                    <a href="tel:+905559876543" className="hover:text-primary transition-colors">
                      +90 (555) 987-6543
                    </a>
                  </p>
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">✉️</span>
                    <a href="mailto:antalya@aktas-grup.com" className="hover:text-primary transition-colors">
                      antalya@aktas-grup.com
                    </a>
                  </p>
                </div>
              </div>

              {/* General Inquiries */}
              <div className="bg-secondary rounded-lg p-8">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <Mail size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Genel İletişim</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">🌐</span>
                    <span>www.aktas-grup.com</span>
                  </p>
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">✉️</span>
                    <a href="mailto:info@aktas-grup.com" className="hover:text-primary transition-colors">
                      info@aktas-grup.com
                    </a>
                  </p>
                  <p className="flex gap-2 items-start">
                    <span className="flex-shrink-0 mt-1">⏰</span>
                    <span>Pazartesi - Cuma: 09:00 - 18:00</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-4xl font-bold mb-12 text-foreground text-center">
                Bize Mesaj Gönderin
              </h2>
              <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 shadow-sm border border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                      Adınız Soyadınız *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Adınız Soyadınız"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                      E-posta Adresiniz *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="ornek@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                      Telefon Numaranız
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="+90 (555) 123-4567"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                      Konu
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">Konu Seçiniz</option>
                      <option value="test-services">Test Hizmetleri</option>
                      <option value="construction">İnşaat Hizmetleri</option>
                      <option value="transportation">Taşımacılık Hizmetleri</option>
                      <option value="partnership">İş Ortaklığı</option>
                      <option value="career">Kariyer</option>
                      <option value="other">Diğer</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                    Mesajınız *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="Mesajınızı yazınız..."
                    required
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Mesajı Gönder
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* Career CTA */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ekibimize Katılmak İstiyorsanız
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              MAN ve Volkswagen projeleri için yetenek toplama yapıyoruz. Mühendislik ve teknoloji alanında
              tutkulu profesyonelleri arıyoruz.
            </p>
            <Button
              className="bg-white hover:bg-gray-100 text-primary font-semibold text-lg px-8"
              onClick={() => {
                setFormData({ ...formData, subject: "career" });
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Başvuru Yap
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
