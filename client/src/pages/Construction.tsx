import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Building2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

/**
 * CONSTRUCTION SERVICES PAGE
 * Design: Corporate Minimalism with Technical Authority
 * Information about construction and building solutions
 */

export default function Construction() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-14 sm:py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl sm:text-5xl font-bold mb-5 sm:mb-6 text-foreground">
              İnşaat Hizmetleri
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl">
              Antalya merkezli, modern yapı çözümleri ve İSG odaklı inşaat projelerimizle sektörde güvenilir
              bir ortak olarak hizmet vermekteyiz.
            </p>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Modern Yapı Çözümleri
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Aktaş Grup'un inşaat bölümü, Antalya'da uzun yıllara dayanan tecrübesi ile modern, güvenli ve
                kaliteli yapı çözümleri sunmaktadır. İş Sağlığı ve Güvenliği (İSG) standartlarına uygun olarak
                gerçekleştirilen projelerimiz, müşteri memnuniyeti ve kaliteyi ön planda tutmaktadır.
              </p>
            </div>

            {/* Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Commercial Buildings */}
              <div className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Ticari Yapılar
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Modern ofis binaları, ticari merkezler ve endüstriyel tesislerin tasarım ve inşasında
                  uzmanlaşmış ekibimiz, en yüksek standartları sağlamaktadır.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Proje yönetimi ve danışmanlık</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Yapısal tasarım ve mühendislik</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">İnşaat ve tamamlama işleri</span>
                  </li>
                </ul>
              </div>

              {/* Residential Projects */}
              <div className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Konut Projeleri
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Yaşam kalitesini ön planda tutarak tasarlanan konut projelerimiz, modern mimariye ve
                  fonksiyonelliğe uygun çözümler sunmaktadır.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Apartman ve villa inşaatı</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Peyzaj ve dış mekan tasarımı</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Kalite kontrol ve denetim</span>
                  </li>
                </ul>
              </div>

              {/* Infrastructure */}
              <div className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Altyapı Projeleri
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Su, elektrik, doğalgaz ve harita mühendisliği alanlarında altyapı projelerinin tasarım
                  ve inşasında deneyimli ekibimiz bulunmaktadır.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Su ve kanalizasyon sistemleri</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Elektrik ve telekomünikasyon</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Yol ve ulaştırma altyapısı</span>
                  </li>
                </ul>
              </div>

              {/* Renovation & Restoration */}
              <div className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Renovasyon & Restorasyon
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Mevcut yapıların modernizasyonu ve restorasyon işlerinde, orijinal mimarinin korunması
                  ile modern standartların sağlanması arasında denge kurmaktayız.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Yapı denetim ve analiz</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Seismic güçlendirme</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle size={18} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Enerji verimliliği iyileştirmeleri</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Safety & Quality */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-foreground text-center">
              İSG ve Kalite Standartları
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  İş Sağlığı ve Güvenliği
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Tüm projelerimizde İSG standartlarına uyum sağlanmaktadır. Çalışan ve site güvenliği
                  en yüksek önceliğimizdir.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  Kalite Yönetimi
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  ISO 9001 standartlarına uygun kalite yönetim sistemi ile tüm projelerimiz
                  kontrol altında tutulmaktadır.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  Çevre Sorumluluğu
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Çevre dostu inşaat uygulamaları ve atık yönetimi ile sürdürülebilir projeler
                  gerçekleştirmekteyiz.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-12 text-foreground text-center">
              Neden Bizi Seçmelisiniz?
            </h2>
            <div className="max-w-3xl mx-auto">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Deneyim ve Uzmanlık</h3>
                    <p className="text-muted-foreground">
                      Antalya'da uzun yıllara dayanan inşaat tecrübesi ile binlerce başarılı proje tamamlamıştır.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Kalite Taahhüdü</h3>
                    <p className="text-muted-foreground">
                      Her projede en yüksek kalite standartlarını sağlamak için titiz denetim yapılmaktadır.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Zamanında Teslim</h3>
                    <p className="text-muted-foreground">
                      Proje yönetimi ve planlama ile belirlenen zaman çerçevesinde teslim sağlanmaktadır.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Müşteri Memnuniyeti</h3>
                    <p className="text-muted-foreground">
                      Müşteri ihtiyaçlarını anlamak ve beklentileri aşmak bizim temel hedefimizdir.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              İnşaat Projeniz İçin Teklif Alın
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Antalya'da modern, güvenli ve kaliteli inşaat çözümleri için bize başvurun.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white hover:bg-gray-100 text-primary font-semibold text-lg px-8"
              >
                İletişime Geçin
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
